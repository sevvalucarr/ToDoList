import { getPostDetails, 
    getPostAuthor, 
    fetchAllPosts, 
    fetchCommentsByPostId, 
    findPostById 
} from './apiService.js';

async function displayPostData() {

 try {
        const allPosts = await fetchAllPosts();
    const allPostTitles = allPosts.data.map(post => post.title);
        console.log("All Posts Titles:", allPostTitles);

  } catch (error) {
    console.error("Error fetching all posts:", error.message);
  }

} 
console.log("----------------------------------------------");


try {
    const findPost = await findPostById(101);
    console.log("Found Post:", findPost.data);
} 
catch (error) {
    console.error("Error fetching post:", error.message);
}
console.log("----------------------------------------------");


try {
    const postComments = await fetchCommentsByPostId(101);
    console.log("Comments for Post ID 1:", postComments.data);
} 
catch (error) {
    console.error("Error fetching comments for post ID 1:", error.message);
}
console.log("----------------------------------------------");


try {
    const allInfoPosts = await findPostById(101);
    const detailedPost = getPostDetails(allInfoPosts.data);
    console.log("Detailed Post Info:", detailedPost);
    const comments = await fetchCommentsByPostId(101);
    detailedPost.comments = comments.data;

} catch (error) {
    console.error("Error processing post details:", error.message);
}
console.log("----------------------------------------------");


try {
    const nonExistentPost = await findPostById(999);
    console.log("Non-existent Post:", nonExistentPost.data);
} catch (error) {
    console.error("Error fetching non-existent post:", error.message);
}   
console.log("----------------------------------------------");


try {
    const post = await findPostById(103);
    const specificPost = {
        ...post.data,
        fetchTime: new Date()
    };
    console.log("Post with fetchTime:", specificPost);


    const { id, ...postInfo } = specificPost;
    console.log("Post Info (without ID):", postInfo);

} catch (error) {
    console.error(error.message);
}
console.log("----------------------------------------------");




async function getPostWithComments(postId) {
    try {
        const [postResult, commentsResult] = await Promise.all([
            findPostById(postId),
            fetchCommentsByPostId(postId)
        ]);

        return {
            post: postResult.data,
            comments: commentsResult.data
        };

    } catch (error) {
        console.error("Error fetching post with comments:", error.message);
        throw error;
    }
}


displayPostData();


async function getFormattedPostData() {
    try {
        const allPosts = await fetchAllPosts();

        const formattedPosts = allPosts.data.map(post => {
            const entries = Object.entries(post);

            const logMessage = entries.map(([key, value]) => `${key}: ${value}`).join(", ");

            return logMessage;
        });

        return formattedPosts;

    } catch (error) {
        console.error(error.message);
    }
}






    
