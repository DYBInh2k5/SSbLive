/**
 * Post content component handling text and media display
 */
const PostContent = ({ post }) => {
  const renderMedia = () => {
    if (!post.mediaUrls || post.mediaUrls.length === 0) return null;

    switch (post.postType) {
      case 'image':
        return (
          <div className="mb-4">
            <div className="grid gap-2">
              {post.mediaUrls.map((url, index) => (
                <img
                  key={index}
                  src={url}
                  alt={`Post media ${index + 1}`}
                  className="w-full rounded-lg object-cover max-h-96 cursor-pointer hover:opacity-95 transition-opacity"
                  onClick={() => {
                    // TODO: Open image viewer modal
                    console.log('Open image viewer for:', url);
                  }}
                />
              ))}
            </div>
          </div>
        );
      
      case 'video':
        return (
          <div className="mb-4">
            <video
              controls
              className="w-full rounded-lg max-h-96"
              poster={post.thumbnailUrl}
            >
              <source src={post.mediaUrls[0]} type="video/mp4" />
              Trình duyệt của bạn không hỗ trợ video.
            </video>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <>
      {/* Text Content */}
      <div className="mb-4">
        <p className="text-gray-900 whitespace-pre-wrap leading-relaxed">
          {post.content}
        </p>
      </div>

      {/* Media Content */}
      {renderMedia()}
    </>
  );
};

export default PostContent;