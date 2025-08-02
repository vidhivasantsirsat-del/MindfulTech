import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CommunityPost } from "@shared/schema";

interface CommunityPostProps {
  post: CommunityPost & { authorName?: string };
  onLike?: (postId: string) => void;
  onReply?: (postId: string) => void;
}

export default function CommunityPostComponent({ post, onLike, onReply }: CommunityPostProps) {
  const getPostColor = (type: string) => {
    switch (type) {
      case 'tip':
        return 'bg-purple-50 border-purple-200';
      case 'question':
        return 'bg-blue-50 border-blue-200';
      case 'support':
        return 'bg-green-50 border-green-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getAuthorColor = (type: string) => {
    switch (type) {
      case 'tip':
        return 'bg-calm-purple';
      case 'question':
        return 'bg-soft-blue';
      case 'support':
        return 'bg-mint-green';
      default:
        return 'bg-gray-500';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'tip':
        return 'shared a tip';
      case 'question':
        return 'asked';
      case 'support':
        return 'shared';
      default:
        return 'posted';
    }
  };

  const getActionColor = (type: string) => {
    switch (type) {
      case 'tip':
        return 'text-purple-600 hover:text-purple-800';
      case 'question':
        return 'text-blue-600 hover:text-blue-800';
      case 'support':
        return 'text-green-600 hover:text-green-800';
      default:
        return 'text-gray-600 hover:text-gray-800';
    }
  };

  return (
    <Card className={`${getPostColor(post.type)} border`}>
      <CardContent className="p-4">
        <div className="flex items-center space-x-2 mb-2">
          <div className={`w-6 h-6 ${getAuthorColor(post.type)} rounded-full flex items-center justify-center`}>
            <span className="text-white text-xs font-medium">
              {post.isAnonymous ? "A" : (post.authorName?.[0] || "U")}
            </span>
          </div>
          <span className="text-sm font-medium text-gray-900">
            {post.isAnonymous ? "Anonymous" : (post.authorName || "User")} {getTypeLabel(post.type)}
          </span>
        </div>
        
        <p className="text-sm text-gray-700 mb-3">{post.content}</p>
        
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onLike?.(post.id)}
            className={`text-xs ${getActionColor(post.type)} p-0 h-auto hover:bg-transparent`}
          >
            <i className="fas fa-thumbs-up mr-1"></i>
            {post.likes}
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onReply?.(post.id)}
            className={`text-xs ${getActionColor(post.type)} p-0 h-auto hover:bg-transparent`}
          >
            <i className="fas fa-reply mr-1"></i>
            {post.type === 'question' ? 'Help' : 'Reply'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
