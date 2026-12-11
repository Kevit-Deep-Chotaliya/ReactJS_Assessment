
import { useState } from "react";

const PostCard = () => {

    const [isLiked, setIsLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(0);

    const handleLike = () => {
        if (isLiked) {
            setLikeCount(prev => prev - 1);
            setIsLiked(false);
        } else {
            setLikeCount(prev => prev + 1);
            setIsLiked(true);
        }
    };

    return (
        <div>
            <h2>1. PostCard Component</h2>
            <h2><strong>Title: </strong>React Learning</h2>

            <p>
                <strong>Description: </strong>
                React is a JavaScript library used
                to build UI.
            </p>

            <p>Likes: {likeCount}</p>

            <button onClick={handleLike}>
                {isLiked ? "Unlike" : "Like"}
            </button>
        </div>
    );
};

export default PostCard;
