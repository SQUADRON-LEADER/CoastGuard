import { canVerify } from '../../lib/verdict';
import Avatar from '../common/Avatar';
import ReportMedia from '../common/ReportMedia';
import React, { useState, useEffect } from 'react';
import DashboardShell from '../dashboard/DashboardShell';
import { motion, AnimatePresence } from 'framer-motion';
import {  
  MessageSquare, 
  ThumbsUp, 
  ThumbsDown,
  Star,
  CheckCircle,
  XCircle,
  MapPin,
  Eye,
  Search} from 'lucide-react';
import { Upload, Comment } from '../../types';
import { formatTimeAgo } from '../../lib/utils';
import { useAuth } from '../../context/AuthContext';
import { useReports } from '../../context/ReportsContext';
import { ReportAccuracyDisplay } from '../common/ReportAccuracyDisplay';
import toast from 'react-hot-toast';

const CommunityDashboard: React.FC = () => {
  const { user } = useAuth();
  const { reports, updateReport } = useReports();
  const [uploads, setUploads] = useState<Upload[]>([]);
  const [selectedUpload, setSelectedUpload] = useState<Upload | null>(null);
  const [showValidationModal, setShowValidationModal] = useState(false);
  const [validationForm, setValidationForm] = useState({
    accuracy: 0,
    relevance: 0,
    safety: 0,
    completeness: 0,
    comment: '',
  });
  const [filter, setFilter] = useState<'all' | 'pending' | 'validated'>('pending');
  const [searchQuery, setSearchQuery] = useState('');
  const [userVotes, setUserVotes] = useState<Record<string, 'up' | 'down' | null>>({});
  const [discussionMode, setDiscussionMode] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectTarget, setRejectTarget] = useState<Upload | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [isRejecting, setIsRejecting] = useState(false);

  useEffect(() => {
    // Show all real reports to community validators
    const communityUploads = reports.filter(upload =>
      upload.verificationStatus === 'pending' ||
      upload.verificationStatus === 'verified' ||
      (upload.upvotes ?? 0) >= 5
    );
    setUploads(communityUploads);
      }, [user, reports]);

  const filteredUploads = uploads.filter(upload => {
    if (searchQuery && !upload.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !upload.description.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    
    switch (filter) {
      case 'pending': return upload.verificationStatus === 'pending';
      case 'validated': return upload.verificationStatus === 'verified';
      default: return true;
    }
  });

  const handleVote = (uploadId: string, voteType: 'up' | 'down') => {
    const currentVote = userVotes[uploadId];
    
    if (currentVote === voteType) {
      toast.error(`You have already ${voteType === 'up' ? 'upvoted' : 'downvoted'} this report`);
      return;
    }
    
    setUploads(prev => prev.map(upload => {
      if (upload.id === uploadId) {
        let newUpvotes = upload.upvotes;
        let newDownvotes = upload.downvotes;
        
        if (currentVote === 'up') newUpvotes--;
        if (currentVote === 'down') newDownvotes--;
        
        if (voteType === 'up') newUpvotes++;
        if (voteType === 'down') newDownvotes++;
        
        return { ...upload, upvotes: newUpvotes, downvotes: newDownvotes };
      }
      return upload;
    }));
    
    setUserVotes(prev => ({ ...prev, [uploadId]: voteType }));
    toast('Votes are not saved yet, so this one is only on your screen.', { id: 'local-only' });
  };

  const openValidationModal = (upload: Upload) => {
    setSelectedUpload(upload);
    setShowValidationModal(true);
  };

  const submitValidation = async () => {
    if (!selectedUpload) return;
    
    // Mark the report as verified and update local state so it moves to the validated tab
    const updatedFields = {
      verificationStatus: 'verified' as const,
      verifiedBy: user?.name || 'Community',
      verifiedAt: new Date(),
    };

    try {
      await updateReport(selectedUpload.id, updatedFields);
    } catch (error) {
      toast.error(`Not saved. ${(error as Error).message}`);
      return;
    }

    setShowValidationModal(false);
    setSelectedUpload(null);
    setValidationForm({ accuracy: 0, relevance: 0, safety: 0, completeness: 0, comment: '' });
    
    toast.success('Report marked as verified');
  };

  const openRejectModal = (upload: Upload) => {
    setRejectTarget(upload);
    setRejectionReason('');
    setShowRejectModal(true);
  };

  const submitRejection = async () => {
    if (!rejectTarget || !rejectionReason.trim()) return;
    setIsRejecting(true);
    const updatedFields = {
      verificationStatus: 'rejected' as const,
      verifiedBy: user?.name || 'Community',
      verifiedAt: new Date(),
      flagReason: rejectionReason,
    };
    try {
      await updateReport(rejectTarget.id, updatedFields);
    } catch (err) {
      toast.error(`Not saved. ${(err as Error).message}`);
      setIsRejecting(false);
      return;
    }
    setIsRejecting(false);
    setShowRejectModal(false);
    setRejectTarget(null);
    setRejectionReason('');
    toast.success('Report rejected');
  };

  const addComment = (uploadId: string) => {
    if (!newComment.trim()) return;
    
    const comment: Comment = {
      id: Date.now().toString(),
      userId: user?.id || '',
      userName: user?.name || '',
      userAvatar: user?.avatar,
      content: newComment,
      createdAt: new Date(),
      isVerifier: false,
      language: 'en',
    };
    
    setUploads(prev => prev.map(upload => {
      if (upload.id === uploadId) {
        return { ...upload, comments: [...upload.comments, comment] };
      }
      return upload;
    }));
    
    setNewComment('');
    toast('Comments are not saved yet, so this one is only on your screen.', { id: 'local-only' });
  };

  const StarRating: React.FC<{ value: number; onChange: (value: number) => void; readonly?: boolean }> = ({ 
    value, onChange, readonly = false 
  }) => (
    <div className="flex space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => !readonly && onChange(star)}
          className={`${readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110'} transition-transform`}
        >
          <Star 
            className={`h-5 w-5 ${star <= value ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
          />
        </button>
      ))}
    </div>
  );


  return (
    <>
      {/* Background Video */}
      <DashboardShell
        role="community_validator"
        name={user?.name}
        stats={[
          { label: 'Waiting for review', value: reports.filter(r => r.verificationStatus === 'pending').length },
          { label: 'Verified by you', value: reports.filter(r => r.verificationStatus === 'verified' && r.verifiedBy === user?.name).length },
          { label: 'Rejected by you', value: reports.filter(r => r.verificationStatus === 'rejected' && r.verifiedBy === user?.name).length },
          { label: 'All reports', value: reports.length },
        ]}
      >
        <div className="lg:col-span-3">
        <button type="button" aria-pressed={discussionMode} onClick={() => setDiscussionMode(!discussionMode)}
          className={`mb-3 min-h-11 rounded-xl border px-4 font-semibold ${discussionMode ? 'border-emerald-700 bg-emerald-50 text-emerald-900' : 'border-sand-300 text-ocean-800'}`}>
          Show discussion
        </button>

        {/* ── SEARCH AND FILTERS ── */}
        <div className="premium-card" style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
            <div style={{ flex: 1, maxWidth: 400 }}>
              <div style={{ position: 'relative' }}>
                <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#8D9AB0', pointerEvents: 'none' }} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search community reports..."
                  style={{
                    width: '100%', boxSizing: 'border-box',
                    padding: '10px 14px 10px 36px',
                    background: '#F8FAFD', border: '1.5px solid rgba(10,37,64,0.1)',
                    borderRadius: '12px', fontSize: '0.875rem', color: '#061829', outline: 'none',
                  }}
                  onFocus={e => { e.target.style.borderColor = '#3B9EFF'; e.target.style.boxShadow = '0 0 0 3px rgba(59,158,255,0.1)'; }}
                  onBlur={e => { e.target.style.borderColor = 'rgba(10,37,64,0.1)'; e.target.style.boxShadow = 'none'; }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', background: '#F8FAFD', borderRadius: '12px', padding: '4px', border: '1px solid rgba(10,37,64,0.08)', gap: '2px' }}>
              {[
                { value: 'pending', label: 'Pending' },
                { value: 'validated', label: 'Validated' },
                { value: 'all', label: 'All Reports' },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setFilter(option.value as any)}
                  style={{
                    padding: '7px 14px', borderRadius: '9px', border: 'none', cursor: 'pointer',
                    fontSize: '0.78rem', fontWeight: 500, transition: 'all 0.2s',
                    background: filter === option.value ? 'linear-gradient(135deg, #0A2540, #1565C0)' : 'transparent',
                    color: filter === option.value ? 'white' : '#5A6A84',
                    boxShadow: filter === option.value ? '0 2px 8px rgba(10,37,64,0.2)' : 'none',
                  }}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Community Validation Cards */}
        <div className="grid lg:grid-cols-2 gap-6">
          {filteredUploads.map((upload, index) => (
            <motion.div
              key={upload.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="elevated-card overflow-hidden"
            >
              {/* Image Header */}
              <div className="relative h-48">
                <ReportMedia src={upload.fileUrl || upload.thumbnailUrl} type={upload.type} alt={upload.title} className="h-full w-full object-cover" />
                <div className="absolute top-3 left-3 flex items-center space-x-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    upload.verificationStatus === 'verified' ? 'bg-emerald-50 text-emerald-700' :
                    upload.verificationStatus === 'pending' ? 'bg-amber-50 text-amber-700' :
                    upload.verificationStatus === 'rejected' ? 'bg-red-50 text-red-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {upload.verificationStatus}
                  </span>
                  {upload.upvotes >= 10 && (
                    <span className="bg-ocean-50 text-ocean-700 px-2 py-0.5 rounded-full text-xs font-medium">
                      High Interest
                    </span>
                  )}
                </div>
                <div className="absolute bottom-4 right-4">
                  <div className="bg-black/70 backdrop-blur-sm text-white p-2 rounded-lg flex items-center space-x-2 text-sm">
                    <Eye className="h-4 w-4" />
                    <span>{upload.views}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-base font-bold text-ocean-800 line-clamp-2">{upload.title}</h3>
                  <div className="flex items-center space-x-2 ml-3 shrink-0">
                    {upload.verificationStatus !== 'rejected' && (
                      <button
                        onClick={() => openValidationModal(upload)}
                        className="btn-primary text-xs px-3 py-1.5 flex items-center space-x-1"
                      >
                        <CheckCircle className="h-3.5 w-3.5" />
                        <span>{upload.verificationStatus === 'verified' ? 'Re-evaluate' : 'Validate'}</span>
                      </button>
                    )}
                    {upload.verificationStatus !== 'rejected' && (
                      <button
                        onClick={() => openRejectModal(upload)}
                        className="text-xs px-3 py-1.5 rounded-lg font-medium bg-red-100 text-red-700 hover:bg-red-200 transition-colors flex items-center space-x-1"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        <span>Reject</span>
                      </button>
                    )}
                    {upload.verificationStatus === 'rejected' && (
                      <button
                        onClick={() => openValidationModal(upload)}
                        className="text-xs px-3 py-1.5 rounded-lg font-medium bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition-colors flex items-center space-x-1"
                      >
                        <CheckCircle className="h-3.5 w-3.5" />
                        <span>Re-evaluate</span>
                      </button>
                    )}
                  </div>
                </div>
                
                <p className="text-ocean-500 text-sm mb-4 line-clamp-3">{upload.description}</p>

                {/* AI Accuracy Analysis */}
                <ReportAccuracyDisplay 
                  reportId={upload.id}
                  context="view"
                  reportData={{
                    hazardType: upload.hazardType,
                    severity: upload.severity,
                    hasLocation: !!upload.location,
                    hasDescription: !!upload.description,
                  }}
                  showOnClick={true}
                />

                {/* Hazard Info */}
                {upload.hazardType && (
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium capitalize">
                      {upload.hazardType.replace('_', ' ')}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${
                      upload.severity === 'critical' ? 'bg-red-100 text-red-700' :
                      upload.severity === 'severe' ? 'bg-red-100 text-red-700' :
                      upload.severity === 'serious' ? 'bg-orange-100 text-orange-700' :
                      upload.severity === 'moderate' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {upload.severity}
                    </span>
                  </div>
                )}

                {/* Location & Reporter */}
                <div className="flex items-center justify-between text-xs text-ocean-400 mb-4">
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>{upload.location.address.split(',')[0]}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Avatar src={upload.userAvatar} name={upload.userName} className="w-6 h-6" />
                    <span>{upload.userName}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => handleVote(upload.id, 'up')}
                      className={`flex items-center space-x-2 transition-colors ${
                        userVotes[upload.id] === 'up' 
                          ? 'text-green-600' 
                          : 'text-gray-600 hover:text-green-600'
                      }`}
                    >
                      <ThumbsUp className={`h-5 w-5 ${userVotes[upload.id] === 'up' ? 'fill-current' : ''}`} />
                      <span className="font-medium">{upload.upvotes}</span>
                    </button>

                    <button
                      onClick={() => handleVote(upload.id, 'down')}
                      className={`flex items-center space-x-2 transition-colors ${
                        userVotes[upload.id] === 'down' 
                          ? 'text-red-600' 
                          : 'text-gray-600 hover:text-red-600'
                      }`}
                    >
                      <ThumbsDown className={`h-5 w-5 ${userVotes[upload.id] === 'down' ? 'fill-current' : ''}`} />
                      <span className="font-medium">{upload.downvotes}</span>
                    </button>

                    <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors">
                      <MessageSquare className="h-5 w-5" />
                      <span className="font-medium">{upload.comments.length}</span>
                    </button>
                  </div>

                  <div className="flex items-center space-x-2">
                  </div>
                </div>

                {/* Discussion Mode - Comments */}
                {discussionMode && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="space-y-3 mb-4">
                      {upload.comments.slice(0, 2).map((comment) => (
                        <div key={comment.id} className="flex items-start space-x-3">
                          <Avatar src={comment.userAvatar} name={comment.userName} className="w-8 h-8" />
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="font-medium text-gray-800 text-sm">{comment.userName}</span>
                              <span className="text-xs text-gray-500">{formatTimeAgo(comment.createdAt)}</span>
                            </div>
                            <p className="text-gray-700 text-sm">{comment.content}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Avatar src={user?.avatar} name={user?.name} className="w-8 h-8" />
                      <div className="flex-1 flex space-x-2">
                        <input
                          type="text"
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                          placeholder="Add to the discussion..."
                          className="flex-1 p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent text-sm"
                          onKeyPress={(e) => e.key === 'Enter' && addComment(upload.id)}
                        />
                        <button
                          onClick={() => addComment(upload.id)}
                          disabled={!newComment.trim()}
                          className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                        >
                          <MessageSquare className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Reject Modal */}
        <AnimatePresence>
          {showRejectModal && rejectTarget && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
              onClick={() => !isRejecting && setShowRejectModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl max-w-md w-full shadow-glass-xl p-6"
              >
                <div className="flex items-center space-x-3 mb-5">
                  <div className="w-11 h-11 bg-red-100 rounded-full flex items-center justify-center">
                    <XCircle className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-ocean-800">Reject Report</h3>
                    <p className="text-xs text-ocean-500">This will flag the report for the submitter</p>
                  </div>
                </div>

                <div className="mb-4 p-3 bg-sand-50 rounded-xl">
                  <p className="text-sm font-medium text-ocean-800 line-clamp-2">{rejectTarget.title}</p>
                  <p className="text-xs text-ocean-500 mt-1">{rejectTarget.description.substring(0, 100)}...</p>
                </div>

                <label className="block text-sm font-semibold text-ocean-700 mb-2">
                  Reason for rejection <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  rows={3}
                  autoFocus
                  className="w-full p-3 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-400 focus:border-transparent mb-5"
                  placeholder="e.g. Blurry image, wrong location, not a coastal hazard..."
                />

                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowRejectModal(false)}
                    disabled={isRejecting}
                    className="flex-1 border border-gray-200 text-ocean-700 py-2.5 rounded-xl font-medium hover:bg-sand-50 transition-colors text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={submitRejection}
                    disabled={!rejectionReason.trim() || isRejecting}
                    className="flex-1 bg-red-600 text-white py-2.5 rounded-xl font-medium hover:bg-red-700 transition-colors disabled:opacity-50 text-sm flex items-center justify-center space-x-2"
                  >
                    {isRejecting ? (
                      <><span className="h-4 w-4 border-2 border-white/50 border-t-white rounded-full animate-spin" /><span>Rejecting...</span></>
                    ) : (
                      <><XCircle className="h-4 w-4" /><span>Confirm Rejection</span></>
                    )}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Validation Modal */}
        <AnimatePresence>
          {showValidationModal && selectedUpload && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-glass-xl"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-ocean-800">Community Validation</h3>
                    <button
                      onClick={() => setShowValidationModal(false)}
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="mb-6">
                    <ReportMedia src={selectedUpload.fileUrl} type={selectedUpload.type} alt={selectedUpload.title} className="w-full h-48 object-cover rounded-xl mb-4" />
                    <h4 className="text-base font-bold text-ocean-800 mb-2">{selectedUpload.title}</h4>
                    <p className="text-ocean-500 text-sm">{selectedUpload.description}</p>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-xs font-medium text-ocean-700 mb-2">
                        Rate the accuracy of this report
                      </label>
                      <StarRating 
                        value={validationForm.accuracy} 
                        onChange={(value) => setValidationForm({ ...validationForm, accuracy: value })} 
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-ocean-700 mb-2">
                        Rate the relevance to community safety
                      </label>
                      <StarRating 
                        value={validationForm.relevance} 
                        onChange={(value) => setValidationForm({ ...validationForm, relevance: value })} 
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-ocean-700 mb-2">
                        Rate the safety importance
                      </label>
                      <StarRating 
                        value={validationForm.safety} 
                        onChange={(value) => setValidationForm({ ...validationForm, safety: value })} 
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-ocean-700 mb-2">
                        Rate the completeness of information
                      </label>
                      <StarRating 
                        value={validationForm.completeness} 
                        onChange={(value) => setValidationForm({ ...validationForm, completeness: value })} 
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-ocean-700 mb-2">
                        Additional Comments
                      </label>
                      <textarea
                        value={validationForm.comment}
                        onChange={(e) => setValidationForm({ ...validationForm, comment: e.target.value })}
                        rows={4}
                        className="w-full p-3 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                        placeholder="Share your thoughts on this report's validity and usefulness..."
                      />
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-sand-800">Verifying needs all four ratings with an average of 3 or more. If the report scores lower, reject it instead.</p>

                  <div className="flex space-x-3 mt-6">
                    <button
                      onClick={() => setShowValidationModal(false)}
                      className="flex-1 border border-gray-200 text-ocean-700 py-3 rounded-xl font-medium hover:bg-sand-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={submitValidation}
                      disabled={!canVerify([validationForm.accuracy, validationForm.relevance, validationForm.safety, validationForm.completeness])}
                      className="flex-1 btn-primary py-3 rounded-xl disabled:opacity-50"
                    >
                      Mark verified
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </DashboardShell>
    </>
  );
};

export default CommunityDashboard;