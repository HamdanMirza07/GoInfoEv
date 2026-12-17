import React, { useState, useEffect, useMemo } from 'react';
import {
  FileText,
  Upload,
  Plus,
  Trash2,
  Edit3,
  Search,
  CheckCircle2,
  AlertCircle,
  Download,
  RotateCcw,
  Save,
  X,
  FileArchive,
  Sparkles,
  Globe,
  Image as ImageIcon,
} from 'lucide-react';
import type { BlogPost } from '../BlogsPage';
import type { TabType } from '../Navbar';
import { BLOG_CATEGORIES } from '../../data/allBlogPosts';
import { getAdminAuthHeaders } from '../../utils/authHeaders';
import { useCatalog } from '../../context/CatalogContext';
import {
  SAMPLE_BLOGS_CSV,
  SAMPLE_SEO_TEXT,
  StoredBlogsState,
  ZipBlogExtractionResult,
  createSampleBlogZipBlob,
  downloadTextFile,
  extractBlogsFromZipData,
  fetchBlogsStateFromServer,
  mergeBlogsList,
  notifyContentUpdated,
  parseBulkBlogsInput,
  parseSeoTextToBlogs,
  saveLocalBlogsState,
  slugifyContentId,
} from '../../utils/contentStore';

interface AdminBlogsPanelProps {
  onTotalCountChange?: (count: number) => void;
  onAuthExpired?: () => void;
}

interface SectionDraft {
  heading: string;
  bodyText: string;
  callout: string;
}

type BlogUploadMode = 'seo-text' | 'zip' | 'bulk' | 'compose' | 'library';

const RELATED_TOOLS: { value: TabType; label: string }[] = [
  { value: 'savings', label: 'Fuel Savings Calculator' },
  { value: 'range', label: 'Range Estimator' },
  { value: 'charging', label: 'Charging Cost Calculator' },
  { value: 'battery', label: 'Battery Health Tracker' },
  { value: 'solar', label: 'Solar EV Sizing' },
  { value: 'rider', label: 'Gig Rider Profit Calculator' },
  { value: 'products', label: 'EV Bikes Catalog' },
  { value: 'comparison', label: 'Model Comparison' },
  { value: 'charging-stations', label: 'Charging Stations Finder' },
];

export const AdminBlogsPanel: React.FC<AdminBlogsPanelProps> = ({
  onTotalCountChange,
  onAuthExpired,
}) => {
  const { uploadImageFile } = useCatalog();
  const [subMode, setSubMode] = useState<BlogUploadMode>('seo-text');
  const [blogsState, setBlogsState] = useState<StoredBlogsState>({ customBlogs: [], deletedIds: [] });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  // Composer fields
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [slugId, setSlugId] = useState('');
  const [category, setCategory] = useState<string>('🛵 Buyer Guides');
  const [readTime, setReadTime] = useState('5 min read');
  const [author, setAuthor] = useState('goinfoEV Editorial Team');
  const [relatedTool, setRelatedTool] = useState<TabType>('savings');
  const [relatedToolLabel, setRelatedToolLabel] = useState('Open Savings Calculator');
  const [featured, setFeatured] = useState(false);
  const [coverImage, setCoverImage] = useState('');
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingBulkImages, setUploadingBulkImages] = useState(false);
  const [excerpt, setExcerpt] = useState('');
  const [introduction, setIntroduction] = useState('');
  const [takeawaysText, setTakeawaysText] = useState('');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [seoKeywords, setSeoKeywords] = useState('');
  const [sections, setSections] = useState<SectionDraft[]>([
    { heading: '', bodyText: '', callout: '' },
  ]);

  // Mode: SEO Text / Markdown Only
  const [seoRawText, setSeoRawText] = useState('');
  const [seoFilename, setSeoFilename] = useState('');
  const [seoDefaultCategory, setSeoDefaultCategory] = useState<string>('🔋 Battery & Chemistry');
  const [seoDefaultTool, setSeoDefaultTool] = useState<TabType>('battery');
  const [seoAuthor, setSeoAuthor] = useState('goinfoEV Editorial Team');
  const [seoOverrideTitle, setSeoOverrideTitle] = useState('');
  const [seoOverrideDesc, setSeoOverrideDesc] = useState('');
  const [seoOverrideKeywords, setSeoOverrideKeywords] = useState('');

  // Mode: ZIP Archive Upload
  const [zipFile, setZipFile] = useState<File | null>(null);
  const [zipDefaultCategory, setZipDefaultCategory] = useState<string>('🛵 Buyer Guides');
  const [zipDefaultTool, setZipDefaultTool] = useState<TabType>('savings');
  const [zipAuthor, setZipAuthor] = useState('goinfoEV Editorial Team');
  const [zipScanResult, setZipScanResult] = useState<ZipBlogExtractionResult | null>(null);
  const [zipScanning, setZipScanning] = useState(false);

  // Mode: Bulk CSV / JSON
  const [bulkRawText, setBulkRawText] = useState('');
  const [bulkFilename, setBulkFilename] = useState('');
  const [bulkPreview, setBulkPreview] = useState<BlogPost[]>([]);
  const [bulkParseError, setBulkParseError] = useState('');

  // Library search & filter
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('All');

  const mergedBlogs = useMemo(() => mergeBlogsList(blogsState), [blogsState]);
  const customIdSet = useMemo(
    () => new Set(blogsState.customBlogs.map((b) => b.id)),
    [blogsState.customBlogs]
  );

  const loadBlogs = async () => {
    setLoading(true);
    const state = await fetchBlogsStateFromServer();
    setBlogsState(state);
    onTotalCountChange?.(mergeBlogsList(state).length);
    setLoading(false);
  };

  useEffect(() => {
    loadBlogs();
  }, []);

  // Live SEO Text Parse Preview
  const seoParsedPosts = useMemo(() => {
    if (!seoRawText.trim()) return [];
    return parseSeoTextToBlogs(seoRawText, {
      filename: seoFilename || undefined,
      defaultCategory: seoDefaultCategory,
      author: seoAuthor,
      relatedTool: seoDefaultTool,
      seoTitle: seoOverrideTitle || undefined,
      seoDescription: seoOverrideDesc || undefined,
      seoKeywords: seoOverrideKeywords || undefined,
    });
  }, [
    seoRawText,
    seoFilename,
    seoDefaultCategory,
    seoAuthor,
    seoDefaultTool,
    seoOverrideTitle,
    seoOverrideDesc,
    seoOverrideKeywords,
  ]);

  const seoWordCount = useMemo(
    () => seoRawText.trim().split(/\s+/).filter(Boolean).length,
    [seoRawText]
  );

  const resetComposer = () => {
    setEditingId(null);
    setTitle('');
    setSlugId('');
    setCategory('🛵 Buyer Guides');
    setReadTime('5 min read');
    setAuthor('goinfoEV Editorial Team');
    setRelatedTool('savings');
    setRelatedToolLabel('Open Savings Calculator');
    setFeatured(false);
    setCoverImage('');
    setExcerpt('');
    setIntroduction('');
    setTakeawaysText('');
    setSeoTitle('');
    setSeoDescription('');
    setSeoKeywords('');
    setSections([{ heading: '', bodyText: '', callout: '' }]);
  };

  const loadPostIntoComposer = (post: BlogPost) => {
    setEditingId(post.id);
    setTitle(post.title);
    setSlugId(post.id);
    setCategory(post.category);
    setReadTime(post.readTime);
    setAuthor(post.author);
    setRelatedTool(post.relatedTool);
    setRelatedToolLabel(post.relatedToolLabel);
    setFeatured(Boolean(post.featured));
    setCoverImage(post.coverImage || '');
    setExcerpt(post.excerpt);
    setIntroduction(post.content.introduction);
    setTakeawaysText((post.content.takeaways || []).join('\n'));
    setSeoTitle(post.seoTitle || '');
    setSeoDescription(post.seoDescription || '');
    setSeoKeywords(post.seoKeywords || '');
    setSections(
      post.content.sections.length > 0
        ? post.content.sections.map((s) => ({
            heading: s.heading,
            bodyText: (s.body || []).join('\n\n'),
            callout: s.callout || '',
          }))
        : [{ heading: '', bodyText: '', callout: '' }]
    );
    setSubMode('compose');
  };

  const publishMultiplePosts = async (posts: BlogPost[], successLabel: string): Promise<boolean> => {
    if (posts.length === 0) return false;
    setSaving(true);
    setError('');
    setNotice('');

    const saveLocallyFallback = (labelSuffix = ' (saved locally)') => {
      const incomingIds = new Set(posts.map((p) => p.id));
      const nextState: StoredBlogsState = {
        customBlogs: [...posts, ...blogsState.customBlogs.filter((b) => !incomingIds.has(b.id))],
        deletedIds: blogsState.deletedIds.filter((id) => !incomingIds.has(id)),
      };
      setBlogsState(nextState);
      saveLocalBlogsState(nextState);
      notifyContentUpdated();
      onTotalCountChange?.(mergeBlogsList(nextState).length);
      setNotice(`${successLabel}${labelSuffix}`);
      return true;
    };

    try {
      // Split into batches under ~2.2 MB JSON so serverless hosts (e.g. Vercel 4.5 MB limit) never reject image-rich posts
      const batches: BlogPost[][] = [];
      let currentBatch: BlogPost[] = [];
      let currentBytes = 0;
      for (const post of posts) {
        const approxBytes = JSON.stringify(post).length;
        if (currentBatch.length > 0 && (currentBytes + approxBytes > 2_200_000 || currentBatch.length >= 25)) {
          batches.push(currentBatch);
          currentBatch = [];
          currentBytes = 0;
        }
        currentBatch.push(post);
        currentBytes += approxBytes;
      }
      if (currentBatch.length > 0) batches.push(currentBatch);

      let latestState: StoredBlogsState | null = null;
      for (const batch of batches) {
        const endpoint = batch.length === 1 ? '/api/admin/blogs' : '/api/admin/blogs/bulk';
        const payload = batch.length === 1 ? batch[0] : { blogs: batch };
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
          credentials: 'include',
          body: JSON.stringify(payload),
        });
        if (res.status === 401) {
          onAuthExpired?.();
          return false;
        }
        const isJson = res.headers.get('content-type')?.includes('application/json');
        if (res.ok && isJson) {
          const data = await res.json();
          latestState = {
            customBlogs: data.customBlogs || [],
            deletedIds: data.deletedIds || [],
          };
        } else if (!isJson || res.status === 404 || res.status >= 500) {
          return saveLocallyFallback(' (saved locally)');
        } else {
          const err = isJson ? await res.json().catch(() => ({})) : {};
          setError(err.error || 'Failed to publish blog articles.');
          return false;
        }
      }

      if (latestState) {
        setBlogsState(latestState);
        saveLocalBlogsState(latestState);
        notifyContentUpdated();
        onTotalCountChange?.(mergeBlogsList(latestState).length);
        setNotice(successLabel);
        return true;
      }
      return false;
    } catch {
      return saveLocallyFallback(' (saved locally)');
    } finally {
      setSaving(false);
    }
  };

  // Publish from SEO Text mode
  const handlePublishSeoText = async () => {
    if (seoParsedPosts.length === 0) {
      setError('Please enter or upload SEO text with a title/heading first.');
      return;
    }
    const ok = await publishMultiplePosts(
      seoParsedPosts,
      `Published ${seoParsedPosts.length} SEO blog article${seoParsedPosts.length > 1 ? 's' : ''} live.`
    );
    if (ok) {
      setSeoRawText('');
      setSeoFilename('');
      setSeoOverrideTitle('');
      setSeoOverrideDesc('');
      setSeoOverrideKeywords('');
    }
  };

  const handleSeoTextFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    setSeoFilename(file.name);
    setSeoRawText(text);
    setError('');
  };

  const scanZipArchive = async (
    file: File,
    cat: string,
    authorName: string,
    tool: TabType
  ) => {
    setZipScanning(true);
    try {
      const buffer = await file.arrayBuffer();
      const result = await extractBlogsFromZipData(buffer, {
        defaultCategory: cat,
        author: authorName,
        relatedTool: tool,
      });
      setZipScanResult(result);
      if (result.error) {
        setError(result.error);
      }
    } catch {
      setError('Could not inspect ZIP file.');
    } finally {
      setZipScanning(false);
    }
  };

  // Handle ZIP File Selection & Client Scan Preview
  const handleZipFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setNotice('');
    setZipFile(file);
    await scanZipArchive(file, zipDefaultCategory, zipAuthor, zipDefaultTool);
  };

  useEffect(() => {
    if (zipFile) {
      scanZipArchive(zipFile, zipDefaultCategory, zipAuthor, zipDefaultTool);
    }
  }, [zipDefaultCategory, zipDefaultTool, zipAuthor]);

  const handleUploadZipToServer = async () => {
    if (!zipFile) return;
    setSaving(true);
    setError('');
    setNotice('');

    const fallbackToExtractedPublish = async () => {
      if (zipScanResult && zipScanResult.items.length > 0) {
        const imgCount = zipScanResult.matchedImagesCount || 0;
        const ok = await publishMultiplePosts(
          zipScanResult.items,
          `Published ${zipScanResult.items.length} blog article${
            zipScanResult.items.length === 1 ? '' : 's'
          }${imgCount > 0 ? ` (${imgCount} cover image${imgCount === 1 ? '' : 's'} attached)` : ''} from "${zipFile.name}".`
        );
        if (ok) {
          setZipFile(null);
          setZipScanResult(null);
          setSubMode('library');
        }
        return true;
      }
      return false;
    };

    try {
      // If archive is under 3.8 MB, try direct server ZIP upload first (saves images to /uploads/ on Express)
      if (zipFile.size <= 3.8 * 1024 * 1024) {
        const formData = new FormData();
        formData.append('file', zipFile);
        formData.append('defaultCategory', zipDefaultCategory);
        formData.append('author', zipAuthor);
        formData.append('relatedTool', zipDefaultTool);

        const res = await fetch('/api/admin/blogs/upload-zip', {
          method: 'POST',
          headers: getAdminAuthHeaders(),
          credentials: 'include',
          body: formData,
        });
        if (res.status === 401) {
          onAuthExpired?.();
          return;
        }
        const isJson = res.headers.get('content-type')?.includes('application/json');
        if (res.ok && isJson) {
          const data = await res.json();
          const nextState: StoredBlogsState = {
            customBlogs: data.customBlogs || [],
            deletedIds: data.deletedIds || [],
          };
          setBlogsState(nextState);
          saveLocalBlogsState(nextState);
          notifyContentUpdated();
          onTotalCountChange?.(mergeBlogsList(nextState).length);
          const imgCount = data.matchedImagesCount || zipScanResult?.matchedImagesCount || 0;
          setNotice(
            `Uploaded ZIP package "${zipFile.name}": ${data.importedCount} blog article${
              data.importedCount === 1 ? '' : 's'
            }${imgCount > 0 ? ` & ${imgCount} cover image${imgCount === 1 ? '' : 's'}` : ''} published live from ${(data.processedFiles || []).length} file(s).`
          );
          setZipFile(null);
          setZipScanResult(null);
          setSubMode('library');
          return;
        }

        // If server rejected due to payload/route/serverless limits and we already extracted valid articles client-side, publish them directly
        const handled = await fallbackToExtractedPublish();
        if (handled) return;

        const err = isJson ? await res.json().catch(() => ({})) : {};
        setError(err.error || 'Failed to upload ZIP archive.');
      } else {
        const handled = await fallbackToExtractedPublish();
        if (!handled) {
          setError('No valid blog articles found inside this ZIP archive.');
        }
      }
    } catch {
      const handled = await fallbackToExtractedPublish();
      if (!handled) {
        setError('Network error while uploading ZIP archive.');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDownloadSampleZip = async () => {
    const blob = await createSampleBlogZipBlob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'goinfoev-sample-blogs-bundle.zip';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Publish from Rich Composer
  const handlePublishBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');
    if (!title.trim() || !excerpt.trim()) {
      setError('Blog title and summary excerpt are required.');
      return;
    }

    const finalId = slugifyContentId(slugId || title, 'blog');
    const cleanSections = sections
      .filter((s) => s.heading.trim() || s.bodyText.trim())
      .map((s) => ({
        heading: s.heading.trim() || 'Article Section',
        body: s.bodyText
          .split(/\n{2,}/)
          .map((p) => p.trim())
          .filter(Boolean),
        ...(s.callout.trim() ? { callout: s.callout.trim() } : {}),
      }));

    const payload: BlogPost = {
      id: finalId,
      title: title.trim(),
      excerpt: excerpt.trim(),
      category,
      readTime: readTime.trim() || '5 min read',
      date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      author: author.trim() || 'goinfoEV Editorial Team',
      relatedTool,
      relatedToolLabel: relatedToolLabel.trim() || 'Open Calculator',
      featured,
      ...(coverImage.trim() ? { coverImage: coverImage.trim() } : {}),
      ...(seoTitle.trim() ? { seoTitle: seoTitle.trim() } : {}),
      ...(seoDescription.trim() ? { seoDescription: seoDescription.trim() } : {}),
      ...(seoKeywords.trim() ? { seoKeywords: seoKeywords.trim() } : {}),
      content: {
        introduction: introduction.trim() || excerpt.trim(),
        sections:
          cleanSections.length > 0
            ? cleanSections
            : [{ heading: 'Overview', body: [introduction.trim() || excerpt.trim()] }],
        takeaways: takeawaysText
          .split('\n')
          .map((t) => t.trim())
          .filter(Boolean),
      },
    };

    if (payload.content.takeaways.length === 0) {
      payload.content.takeaways = [payload.excerpt];
    }

    const ok = await publishMultiplePosts([payload], `Published "${payload.title}" live to Blogs page.`);
    if (ok) resetComposer();
  };

  const handleComposerImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadingCover(true);
    setError('');
    try {
      const res = await uploadImageFile(file);
      if (res.success && res.url) {
        setCoverImage(res.url);
      } else {
        setError(res.error || 'Could not upload blog cover image.');
      }
    } finally {
      setUploadingCover(false);
    }
  };

  const handleBulkRowImageUpload = async (blogIndex: number, file: File) => {
    setUploadingBulkImages(true);
    setError('');
    try {
      const res = await uploadImageFile(file);
      if (res.success && res.url) {
        setBulkPreview((prev) =>
          prev.map((item, idx) => (idx === blogIndex ? { ...item, coverImage: res.url } : item))
        );
        setNotice(`Attached image to "${bulkPreview[blogIndex]?.title || 'blog post'}".`);
      } else {
        setError(res.error || `Failed to upload image "${file.name}".`);
      }
    } finally {
      setUploadingBulkImages(false);
    }
  };

  const handleBulkMultiImagesUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0 || bulkPreview.length === 0) return;
    setUploadingBulkImages(true);
    setError('');
    setNotice('');

    const normalizeKey = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
    let matchedCount = 0;

    try {
      const updated = [...bulkPreview];
      for (const file of files) {
        const stem = file.name.replace(/\.[^.]+$/, '');
        const cleanStem = normalizeKey(stem);
        if (!cleanStem) continue;

        let targetIdx = updated.findIndex((b) => {
          const idKey = normalizeKey(b.id);
          const titleKey = normalizeKey(b.title);
          const coverKey = b.coverImage ? normalizeKey(b.coverImage.replace(/^.*[\\/]/, '').replace(/\.[^.]+$/, '')) : '';
          return (
            idKey === cleanStem ||
            titleKey === cleanStem ||
            (coverKey && coverKey === cleanStem)
          );
        });

        if (targetIdx === -1) {
          targetIdx = updated.findIndex((b) => {
            const idKey = normalizeKey(b.id);
            const titleKey = normalizeKey(b.title);
            return idKey.includes(cleanStem) || cleanStem.includes(idKey) || titleKey.includes(cleanStem);
          });
        }

        if (targetIdx !== -1) {
          const res = await uploadImageFile(file);
          if (res.success && res.url) {
            updated[targetIdx] = { ...updated[targetIdx], coverImage: res.url };
            matchedCount += 1;
          }
        }
      }

      setBulkPreview(updated);
      setNotice(
        matchedCount > 0
          ? `Matched and uploaded ${matchedCount} cover image${matchedCount === 1 ? '' : 's'} to CSV rows. Click "Publish Blogs Live" to save.`
          : 'No filenames matched the CSV blog slugs/titles. Tip: name images after each blog slug ID or use the per-row Upload button below.'
      );
    } finally {
      setUploadingBulkImages(false);
    }
  };

  const handleBulkFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    setBulkFilename(file.name);
    setBulkRawText(text);
    const parsed = parseBulkBlogsInput(text, file.name);
    setBulkPreview(parsed.items);
    setBulkParseError(parsed.error || '');
  };

  const handleParseBulkText = (text: string) => {
    setBulkRawText(text);
    if (!text.trim()) {
      setBulkPreview([]);
      setBulkParseError('');
      return;
    }
    const parsed = parseBulkBlogsInput(text, bulkFilename);
    setBulkPreview(parsed.items);
    setBulkParseError(parsed.error || '');
  };

  const handleBulkUploadSubmit = async () => {
    if (bulkPreview.length === 0) return;
    const ok = await publishMultiplePosts(
      bulkPreview,
      `Bulk uploaded ${bulkPreview.length} blog article${bulkPreview.length > 1 ? 's' : ''} live.`
    );
    if (ok) {
      setBulkRawText('');
      setBulkFilename('');
      setBulkPreview([]);
      setSubMode('library');
    }
  };

  const handleDeleteBlog = async (id: string) => {
    setError('');
    setNotice('');
    try {
      const res = await fetch(`/api/admin/blogs/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: getAdminAuthHeaders(),
        credentials: 'include',
      });
      if (res.status === 401) {
        onAuthExpired?.();
        return;
      }
      if (res.ok) {
        const data = await res.json();
        const nextState: StoredBlogsState = {
          customBlogs: data.customBlogs || [],
          deletedIds: data.deletedIds || [],
        };
        setBlogsState(nextState);
        saveLocalBlogsState(nextState);
        notifyContentUpdated();
        onTotalCountChange?.(mergeBlogsList(nextState).length);
        setNotice('Blog post removed from live catalog.');
      }
    } catch {
      const nextState: StoredBlogsState = {
        customBlogs: blogsState.customBlogs.filter((b) => b.id !== id),
        deletedIds: Array.from(new Set([...blogsState.deletedIds, id])),
      };
      setBlogsState(nextState);
      saveLocalBlogsState(nextState);
      notifyContentUpdated();
      onTotalCountChange?.(mergeBlogsList(nextState).length);
    }
  };

  const handleRestoreDeleted = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/blogs/${encodeURIComponent(id)}/restore`, {
        method: 'POST',
        headers: getAdminAuthHeaders(),
        credentials: 'include',
      });
      if (res.status === 401) {
        onAuthExpired?.();
        return;
      }
      if (res.ok) {
        const data = await res.json();
        const nextState: StoredBlogsState = {
          customBlogs: data.customBlogs || [],
          deletedIds: data.deletedIds || [],
        };
        setBlogsState(nextState);
        saveLocalBlogsState(nextState);
        notifyContentUpdated();
        onTotalCountChange?.(mergeBlogsList(nextState).length);
      }
    } catch {
      // ignore
    }
  };

  const filteredLibrary = useMemo(() => {
    const q = search.trim().toLowerCase();
    return mergedBlogs.filter((b) => {
      const matchCat = filterCat === 'All' || b.category === filterCat;
      const matchQ =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [mergedBlogs, search, filterCat]);

  return (
    <div className="space-y-5">
      {/* Multi-Option Upload Format Selector Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSubMode('seo-text')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
              subMode === 'seo-text' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>SEO Text / Markdown</span>
          </button>

          <button
            type="button"
            onClick={() => setSubMode('zip')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
              subMode === 'zip' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <FileArchive className="w-3.5 h-3.5" />
            <span>ZIP Package Upload</span>
          </button>

          <button
            type="button"
            onClick={() => setSubMode('bulk')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
              subMode === 'bulk' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>CSV / JSON / File</span>
          </button>

          <button
            type="button"
            onClick={() => setSubMode('compose')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
              subMode === 'compose' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{editingId ? 'Editing Blog' : 'Structured Form'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubMode('library')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
              subMode === 'library' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="tabular-nums">Published ({mergedBlogs.length})</span>
          </button>
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-500 font-medium tabular-nums shrink-0">
          <span>Custom: <strong className="text-slate-900">{blogsState.customBlogs.length}</strong></span>
          <span className="text-slate-300">·</span>
          <span>Live: <strong className="text-slate-900">{mergedBlogs.length}</strong></span>
        </div>
      </div>

      {notice && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* MODE 1: SEO TEXT ONLY / MARKDOWN UPLOADER */}
      {subMode === 'seo-text' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                SEO-Based Text Only Upload (Plain Text / Markdown)
              </h3>
              <p className="text-xs text-slate-500">
                Seedha SEO article text paste karein ya .txt / .md file upload karein — headings, read time, slug, aur takeaways khud extract ho jayenge. Multiple articles ke liye <code className="font-mono bg-slate-100 px-1 rounded">===ARTICLE===</code> use karein.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setSeoRawText(SAMPLE_SEO_TEXT);
                  setSeoFilename('summer-heat-seo-guide.md');
                }}
                className="px-3 py-1.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
              >
                Load SEO Sample
              </button>
              <label className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer flex items-center gap-1.5">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload .TXT / .MD</span>
                <input
                  type="file"
                  accept=".txt,.md,.markdown,text/plain,text/markdown"
                  onChange={handleSeoTextFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Default Category</label>
              <select
                value={seoDefaultCategory}
                onChange={(e) => setSeoDefaultCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
              >
                {BLOG_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Linked Calculator CTA</label>
              <select
                value={seoDefaultTool}
                onChange={(e) => setSeoDefaultTool(e.target.value as TabType)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
              >
                {RELATED_TOOLS.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Author Name</label>
              <input
                type="text"
                value={seoAuthor}
                onChange={(e) => setSeoAuthor(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300"
              />
            </div>
          </div>

          {/* Optional SEO Overrides */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="font-bold text-slate-700">SEO Meta Title (Optional)</label>
                <span className={`font-mono text-[10px] ${seoOverrideTitle.length > 60 ? 'text-amber-600' : 'text-slate-400'}`}>
                  {seoOverrideTitle.length}/60
                </span>
              </div>
              <input
                type="text"
                value={seoOverrideTitle}
                onChange={(e) => setSeoOverrideTitle(e.target.value)}
                placeholder="Auto from first # heading if blank"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="font-bold text-slate-700">Meta Description (Optional)</label>
                <span className={`font-mono text-[10px] ${seoOverrideDesc.length > 160 ? 'text-amber-600' : 'text-slate-400'}`}>
                  {seoOverrideDesc.length}/160
                </span>
              </div>
              <input
                type="text"
                value={seoOverrideDesc}
                onChange={(e) => setSeoOverrideDesc(e.target.value)}
                placeholder="Auto from intro paragraph if blank"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Focus SEO Keywords</label>
              <input
                type="text"
                value={seoOverrideKeywords}
                onChange={(e) => setSeoOverrideKeywords(e.target.value)}
                placeholder="electric scooter lahore, LFP battery, EV savings"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
              />
            </div>
          </div>

          <div className="text-xs">
            <div className="flex items-center justify-between mb-1">
              <label className="font-bold text-slate-700">
                Paste SEO Article Text {seoFilename ? `(${seoFilename})` : ''}
              </label>
              <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                {seoWordCount} words · ~{Math.max(2, Math.ceil(seoWordCount / 200))} min read
              </span>
            </div>
            <textarea
              rows={11}
              value={seoRawText}
              onChange={(e) => setSeoRawText(e.target.value)}
              placeholder={`# Your SEO Blog Title\n\nIntroductory paragraph explaining the topic with primary keywords...\n\n## First Key Subheading\nDetailed points or paragraphs...\n\nTip: Optional callout tip line.\n\n## Key Takeaways\n- First key takeaway\n- Second key takeaway`}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 font-mono text-xs leading-relaxed focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Live Extracted SEO Structure Preview */}
          {seoParsedPosts.length > 0 && (
            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/70 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-700">
                  <Globe className="w-4 h-4" />
                  <span>
                    Detected {seoParsedPosts.length} SEO-Ready Article{seoParsedPosts.length > 1 ? 's' : ''}
                  </span>
                </div>
                <button
                  type="button"
                  disabled={saving}
                  onClick={handlePublishSeoText}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>
                    {saving
                      ? 'Publishing...'
                      : `Publish ${seoParsedPosts.length} SEO Article${seoParsedPosts.length > 1 ? 's' : ''} Live`}
                  </span>
                </button>
              </div>

              <div className="divide-y divide-slate-200 bg-white border border-slate-200 rounded-xl overflow-hidden">
                {seoParsedPosts.map((post) => (
                  <div key={post.id} className="p-3.5 space-y-1 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-extrabold text-slate-900">{post.title}</span>
                      <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                        {post.content.sections.length} sections · {post.content.takeaways.length} takeaways · {post.readTime}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 font-mono">
                      /blogs/{post.id} · {post.category}
                    </div>
                    <p className="text-[11px] text-slate-600 line-clamp-2">{post.seoDescription || post.excerpt}</p>
                    {post.seoKeywords && (
                      <div className="text-[10px] font-mono text-blue-700">Keywords: {post.seoKeywords}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE 2: ZIP ARCHIVE UPLOAD */}
      {subMode === 'zip' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Upload Blogs via .ZIP Package
              </h3>
              <p className="text-xs text-slate-500">
                Ek hi <code className="font-mono bg-slate-100 px-1 rounded">.zip</code> file mein apne saare <code className="font-mono bg-slate-100 px-1 rounded">.md</code>, <code className="font-mono bg-slate-100 px-1 rounded">.txt</code>, <code className="font-mono bg-slate-100 px-1 rounded">.csv</code>, <code className="font-mono bg-slate-100 px-1 rounded">.json</code> ya <code className="font-mono bg-slate-100 px-1 rounded">.html</code> blog articles upload karein. Folder names (e.g. <code className="font-mono">battery/</code>, <code className="font-mono">solar/</code>) se categories khud detect hoti hain.
              </p>
            </div>
            <button
              type="button"
              onClick={handleDownloadSampleZip}
              className="px-3.5 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-700 flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <Download className="w-3.5 h-3.5 text-blue-600" />
              <span>Download Sample .ZIP</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Fallback Category (if no folder/tag)</label>
              <select
                value={zipDefaultCategory}
                onChange={(e) => setZipDefaultCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
              >
                {BLOG_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Default Related Tool</label>
              <select
                value={zipDefaultTool}
                onChange={(e) => setZipDefaultTool(e.target.value as TabType)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
              >
                {RELATED_TOOLS.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Default Author</label>
              <input
                type="text"
                value={zipAuthor}
                onChange={(e) => setZipAuthor(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300"
              />
            </div>
          </div>

          <label className="block border-2 border-dashed border-slate-300 hover:border-blue-400 rounded-2xl p-7 text-center bg-slate-50/70 cursor-pointer transition-colors">
            <FileArchive className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <div className="text-xs font-extrabold text-slate-800">
              {zipFile
                ? `Selected Archive: ${zipFile.name} (${(zipFile.size / 1024).toFixed(1)} KB)`
                : 'Click to Select a .ZIP Archive of Blog Posts (Max 50 MB / 1,000 files)'}
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              Supports nested folders containing .md, .txt, .csv, .json, .html files + .png/.jpg/.webp cover images
            </div>
            <input
              type="file"
              accept=".zip,application/zip,application/x-zip-compressed"
              onChange={handleZipFileSelect}
              className="hidden"
            />
          </label>

          {zipScanning && (
            <div className="text-xs font-semibold text-slate-500">Scanning ZIP archive contents...</div>
          )}

          {zipScanResult && (
            <div className="space-y-3 border border-slate-200 rounded-xl p-4 bg-slate-50/60">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="text-xs font-extrabold text-slate-900 tabular-nums">
                  Extracted {zipScanResult.items.length} valid blog article{zipScanResult.items.length === 1 ? '' : 's'} from {zipScanResult.processedFiles.length} file(s)
                  {(zipScanResult.matchedImagesCount || 0) > 0 && (
                    <span className="text-emerald-700 font-bold ml-2">
                      · {zipScanResult.matchedImagesCount} cover image{zipScanResult.matchedImagesCount === 1 ? '' : 's'} matched
                    </span>
                  )}
                  {zipScanResult.skippedFiles.length > 0 && (
                    <span className="text-amber-700 font-semibold ml-2">
                      ({zipScanResult.skippedFiles.length} skipped)
                    </span>
                  )}
                </div>

                {zipScanResult.items.length > 0 && (
                  <button
                    type="button"
                    disabled={saving}
                    onClick={handleUploadZipToServer}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{saving ? 'Uploading ZIP...' : `Publish ${zipScanResult.items.length} Blogs from ZIP`}</span>
                  </button>
                )}
              </div>

              {zipScanResult.items.length > 0 && (
                <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 max-h-60 overflow-y-auto">
                  {zipScanResult.items.map((item) => (
                    <div key={item.id} className="p-3 text-xs flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        {item.coverImage && (
                          <img
                            src={item.coverImage}
                            alt={item.title}
                            className="w-12 h-9 object-cover rounded-lg border border-slate-200 shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <div className="font-bold text-slate-900 truncate">{item.title}</div>
                          <div className="text-[11px] text-slate-500 font-mono truncate">
                            /blogs/{item.id} · {item.category}
                          </div>
                        </div>
                      </div>
                      <span className="text-[11px] font-semibold text-slate-600 shrink-0">{item.readTime}</span>
                    </div>
                  ))}
                </div>
              )}

              {zipScanResult.skippedFiles.length > 0 && (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 space-y-1">
                  <div className="font-bold">Skipped entries:</div>
                  {zipScanResult.skippedFiles.slice(0, 6).map((sf, idx) => (
                    <div key={idx} className="font-mono">
                      {sf.name} — {sf.reason}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* MODE 3: BULK CSV / JSON / TEXT FILE UPLOAD */}
      {subMode === 'bulk' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Bulk Upload Blogs (CSV, JSON, MD, TXT or HTML)</h3>
              <p className="text-xs text-slate-500">
                Upload multiple blog articles at once via .csv, .json, .md, .txt, or .html file, or paste structured content below.
              </p>
            </div>
            <button
              type="button"
              onClick={() => downloadTextFile('goinfoev-blogs-sample.csv', SAMPLE_BLOGS_CSV, 'text/csv;charset=utf-8')}
              className="px-3.5 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-700 flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <Download className="w-3.5 h-3.5 text-blue-600" />
              <span>Download Sample CSV</span>
            </button>
          </div>

          <label className="block border-2 border-dashed border-slate-300 hover:border-blue-400 rounded-2xl p-6 text-center bg-slate-50/70 cursor-pointer transition-colors">
            <Upload className="w-7 h-7 text-blue-600 mx-auto mb-2" />
            <div className="text-xs font-extrabold text-slate-800">
              {bulkFilename ? `Selected: ${bulkFilename}` : 'Choose a .CSV, .JSON, .MD, .TXT or .HTML File'}
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              Supports structured CSV/JSON spreadsheets or Markdown/HTML text files
            </div>
            <input
              type="file"
              accept=".csv,.json,.md,.markdown,.txt,.html,.htm,text/csv,application/json,text/plain,text/markdown"
              onChange={handleBulkFileChange}
              className="hidden"
            />
          </label>

          <div className="text-xs">
            <label className="block font-bold text-slate-700 mb-1">Or Paste CSV / JSON Directly</label>
            <textarea
              rows={6}
              value={bulkRawText}
              onChange={(e) => handleParseBulkText(e.target.value)}
              placeholder='Paste JSON array of BlogPost objects or CSV rows here...'
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-[11px]"
            />
          </div>

          {bulkParseError && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
              {bulkParseError}
            </div>
          )}

          {bulkPreview.length > 0 && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-emerald-700">
                  Ready to publish {bulkPreview.length} blog article{bulkPreview.length > 1 ? 's' : ''}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer">
                    <ImageIcon className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{uploadingBulkImages ? 'Uploading Images...' : 'Auto-Match & Upload Images'}</span>
                    <input
                      type="file"
                      multiple
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      disabled={uploadingBulkImages}
                      onChange={handleBulkMultiImagesUpload}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={handleBulkUploadSubmit}
                    disabled={saving || uploadingBulkImages}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{saving ? 'Uploading...' : `Publish ${bulkPreview.length} Blogs Live`}</span>
                  </button>
                </div>
              </div>

              <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-200 max-h-72 overflow-y-auto">
                {bulkPreview.map((b, idx) => (
                  <div key={b.id} className="p-3 text-xs flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {b.coverImage ? (
                        <img
                          src={b.coverImage}
                          alt={b.title}
                          referrerPolicy="no-referrer"
                          className="w-12 h-9 rounded-lg object-cover border border-slate-200 shrink-0"
                        />
                      ) : (
                        <div className="w-12 h-9 rounded-lg bg-slate-100 border border-dashed border-slate-300 flex items-center justify-center shrink-0 text-slate-400">
                          <ImageIcon className="w-4 h-4" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="font-bold text-slate-900 truncate">{b.title}</div>
                        <div className="text-[11px] text-slate-500 font-mono truncate">{b.id} · {b.category}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] font-semibold text-slate-600 hidden sm:inline">{b.readTime}</span>
                      <label className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-[11px] font-bold text-slate-700 cursor-pointer">
                        {b.coverImage ? 'Change Photo' : 'Upload Photo'}
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/gif"
                          disabled={uploadingBulkImages}
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            e.target.value = '';
                            if (f) void handleBulkRowImageUpload(idx, f);
                          }}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE 4: SINGLE STRUCTURED BLOG COMPOSER */}
      {subMode === 'compose' && (
        <form onSubmit={handlePublishBlog} className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                {editingId ? `Edit Article: ${editingId}` : 'Structured Blog Composer'}
              </h3>
              <p className="text-xs text-slate-500">
                Build section-by-section articles with SEO meta overrides, callouts, and key takeaways.
              </p>
            </div>
            {editingId && (
              <button
                type="button"
                onClick={resetComposer}
                className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-600 hover:bg-slate-50 flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Cancel Edit</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Blog Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (!editingId) setSlugId(slugifyContentId(e.target.value, 'blog'));
                }}
                placeholder="e.g. Best LiFePO4 Electric Bikes in Lahore 2026"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">URL Slug ID *</label>
              <input
                type="text"
                required
                value={slugId}
                onChange={(e) => setSlugId(e.target.value)}
                placeholder="best-lifepo4-bikes-lahore-2026"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white"
              >
                {BLOG_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Read Time</label>
                <input
                  type="text"
                  value={readTime}
                  onChange={(e) => setReadTime(e.target.value)}
                  placeholder="5 min read"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Author</label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="goinfoEV Editorial"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Linked Calculator CTA</label>
              <select
                value={relatedTool}
                onChange={(e) => {
                  const val = e.target.value as TabType;
                  setRelatedTool(val);
                  const found = RELATED_TOOLS.find((t) => t.value === val);
                  if (found) setRelatedToolLabel(`Open ${found.label}`);
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white"
              >
                {RELATED_TOOLS.map((tool) => (
                  <option key={tool.value} value={tool.value}>{tool.label}</option>
                ))}
              </select>
            </div>

            <div className="flex items-end gap-3">
              <div className="flex-1">
                <label className="block font-bold text-slate-700 mb-1">CTA Button Text</label>
                <input
                  type="text"
                  value={relatedToolLabel}
                  onChange={(e) => setRelatedToolLabel(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
                />
              </div>
              <label className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-bold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                />
                <span>Featured</span>
              </label>
            </div>
          </div>

          {/* Blog Cover Image Uploader (Saved to MySQL media_uploads + disk) */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-slate-800">Blog Cover Image (Optional — Saved to MySQL)</span>
              <div className="flex items-center gap-2">
                <label className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold flex items-center gap-1.5 cursor-pointer">
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>{uploadingCover ? 'Uploading...' : 'Upload Image File'}</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    disabled={uploadingCover}
                    onChange={handleComposerImageUpload}
                    className="hidden"
                  />
                </label>
                {coverImage && (
                  <button
                    type="button"
                    onClick={() => setCoverImage('')}
                    className="px-2.5 py-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 font-bold cursor-pointer"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              {coverImage && (
                <img
                  src={coverImage}
                  alt={title || 'Blog cover preview'}
                  referrerPolicy="no-referrer"
                  className="w-24 h-16 rounded-lg object-cover border border-slate-200 bg-white shrink-0"
                />
              )}
              <input
                type="text"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="Paste image URL or upload file above (/uploads/...)"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-mono text-[11px]"
              />
            </div>
          </div>

          {/* SEO Meta Override Box */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="font-bold text-slate-700">SEO Title Tag (Optional)</label>
                <span className={`font-mono text-[10px] ${seoTitle.length > 60 ? 'text-amber-600' : 'text-slate-400'}`}>
                  {seoTitle.length}/60
                </span>
              </div>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder="Defaults to blog title"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="font-bold text-slate-700">SEO Meta Description</label>
                <span className={`font-mono text-[10px] ${seoDescription.length > 160 ? 'text-amber-600' : 'text-slate-400'}`}>
                  {seoDescription.length}/160
                </span>
              </div>
              <input
                type="text"
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                placeholder="Defaults to short excerpt"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">SEO Keywords</label>
              <input
                type="text"
                value={seoKeywords}
                onChange={(e) => setSeoKeywords(e.target.value)}
                placeholder="comma-separated keywords"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Short Excerpt (Card Summary) *</label>
              <textarea
                rows={3}
                required
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="1-2 concise sentences shown on the blog listing card..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Article Introduction Paragraph</label>
              <textarea
                rows={3}
                value={introduction}
                onChange={(e) => setIntroduction(e.target.value)}
                placeholder="Opening context shown in the highlighted intro box..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
              />
            </div>
          </div>

          {/* Dynamic Article Sections */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">
                Article Body Sections ({sections.length})
              </span>
              <button
                type="button"
                onClick={() =>
                  setSections((prev) => [...prev, { heading: '', bodyText: '', callout: '' }])
                }
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Section</span>
              </button>
            </div>

            {sections.map((sec, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-600">Section #{idx + 1}</span>
                  {sections.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setSections((prev) => prev.filter((_, i) => i !== idx))}
                      className="text-rose-600 hover:underline font-bold cursor-pointer"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  value={sec.heading}
                  onChange={(e) =>
                    setSections((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, heading: e.target.value } : item))
                    )
                  }
                  placeholder="Section heading..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-semibold"
                />
                <textarea
                  rows={3}
                  value={sec.bodyText}
                  onChange={(e) =>
                    setSections((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, bodyText: e.target.value } : item))
                    )
                  }
                  placeholder="Write paragraphs (separate paragraphs with a blank line)..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                />
                <input
                  type="text"
                  value={sec.callout}
                  onChange={(e) =>
                    setSections((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, callout: e.target.value } : item))
                    )
                  }
                  placeholder="Optional highlight callout tip..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                />
              </div>
            ))}
          </div>

          <div className="text-xs">
            <label className="block font-bold text-slate-700 mb-1">Key Takeaways (one bullet per line)</label>
            <textarea
              rows={3}
              value={takeawaysText}
              onChange={(e) => setTakeawaysText(e.target.value)}
              placeholder={"LiFePO4 lasts 5+ years in Pakistani summers\nCharge after 11 PM to cut off-peak costs"}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={resetComposer}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-600 cursor-pointer"
            >
              Clear Form
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Publishing...' : editingId ? 'Update Live Blog' : 'Publish Blog Live'}</span>
            </button>
          </div>
        </form>
      )}

      {/* MODE 5: PUBLISHED BLOGS LIBRARY */}
      {subMode === 'library' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search published blogs by title or slug..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
            </div>
            <div className="flex items-center gap-2">
              <select
                value={filterCat}
                onChange={(e) => setFilterCat(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-700"
              >
                {BLOG_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>

              <button
                type="button"
                onClick={async () => {
                  if (!window.confirm("Are you sure you want to delete ALL blogs? This will remove all custom blog posts and hide all built-in blogs.")) {
                    return;
                  }
                  try {
                    const res = await fetch("/api/admin/blogs/clear-all", {
                      method: "DELETE",
                      headers: getAdminAuthHeaders(),
                      credentials: "include",
                    });
                    if (res.status === 401) {
                      onAuthExpired?.();
                      return;
                    }
                    if (res.ok) {
                      const data = await res.json();
                      const nextState: StoredBlogsState = {
                        customBlogs: data.customBlogs || [],
                        deletedIds: data.deletedIds || [],
                      };
                      setBlogsState(nextState);
                      saveLocalBlogsState(nextState);
                      notifyContentUpdated();
                      onTotalCountChange?.(mergeBlogsList(nextState).length);
                      setNotice("All blogs deleted successfully.");
                    }
                  } catch {
                    const nextState: StoredBlogsState = {
                      customBlogs: [],
                      deletedIds: mergedBlogs.map((b) => b.id),
                    };
                    setBlogsState(nextState);
                    saveLocalBlogsState(nextState);
                    notifyContentUpdated();
                    onTotalCountChange?.(0);
                    setNotice("All blogs deleted locally.");
                  }
                }}
                className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete All Blogs</span>
              </button>
            </div>
          </div>

          {blogsState.deletedIds.length > 0 && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-amber-900">
                Hidden built-in blogs ({blogsState.deletedIds.length}):
              </span>
              <div className="flex flex-wrap gap-1.5">
                {blogsState.deletedIds.map((delId) => (
                  <button
                    key={delId}
                    type="button"
                    onClick={() => handleRestoreDeleted(delId)}
                    className="px-2.5 py-1 rounded-lg bg-white border border-amber-300 text-amber-900 font-mono text-[11px] hover:bg-amber-100 flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Restore {delId}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y divide-slate-200">
            {loading ? (
              <div className="p-8 text-center text-xs text-slate-500">Loading blogs...</div>
            ) : filteredLibrary.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">No blog articles match your filter.</div>
            ) : (
              filteredLibrary.map((post) => {
                const isCustom = customIdSet.has(post.id);
                return (
                  <div key={post.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70">
                    <div className="flex items-center gap-3 min-w-0">
                      {post.coverImage && (
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          referrerPolicy="no-referrer"
                          className="w-14 h-11 rounded-lg object-cover border border-slate-200 shrink-0"
                        />
                      )}
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-extrabold text-slate-900">{post.title}</span>
                          <span className={`inline-flex items-center gap-1 text-[11px] font-bold ${isCustom ? 'text-blue-700' : 'text-slate-500'}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${isCustom ? 'bg-blue-600' : 'bg-slate-400'}`} />
                            <span>{isCustom ? 'Admin Uploaded' : 'Built-in'}</span>
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 flex flex-wrap items-center gap-2">
                          <span>{post.category}</span>
                          <span>·</span>
                          <span className="font-mono">{post.id}</span>
                          <span>·</span>
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => loadPostIntoComposer(post)}
                        className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-700 flex items-center gap-1 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-blue-600" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteBlog(post.id)}
                        className="px-3 py-1.5 rounded-xl border border-rose-200 hover:bg-rose-50 text-xs font-bold text-rose-700 flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{isCustom ? 'Delete' : 'Hide'}</span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
