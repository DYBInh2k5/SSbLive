/**
 * Post statistics component showing likes, comments, and shares count
 */
const PostStats = ({ likesCount, commentsCount, sharesCount }) => {
  const stats = [
    { count: likesCount, label: 'lượt thích' },
    { count: commentsCount, label: 'bình luận' },
    { count: sharesCount, label: 'lượt chia sẻ' }
  ].filter(stat => stat.count > 0);

  if (stats.length === 0) return null;

  return (
    <div className="flex items-center justify-between py-2 border-t border-b border-gray-100 mb-4">
      <div className="flex items-center space-x-4 text-sm text-gray-500">
        {stats.map((stat, index) => (
          <span key={index}>
            {stat.count} {stat.label}
          </span>
        ))}
      </div>
    </div>
  );
};

export default PostStats;