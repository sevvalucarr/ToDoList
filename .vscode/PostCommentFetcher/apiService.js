import { posts, comments } from './data.js';

function getPostDetails(post) {
  const copyPost = { ...post };
  copyPost.titleLength = copyPost.title.length;
  const postComments = comments.filter(comment => comment.postId === copyPost.id);
  return { ...copyPost, comments: postComments };
}
 

function getPostAuthor(post) {
  return post.author;
}


function fetchAllPosts() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({
        status: "success",
        data: posts
      });
    }, 1000);
  });
}


function fetchCommentsByPostId(postId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
        const filteredComments = comments.filter(comment => comment.postId === postId);
        resolve({
          status: "success",
          data: filteredComments
        });
    }, 500);
  });
}


function findPostById(postId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const post = posts.find(p => p.id === postId);    
      if (!post) {
        reject({
          status: "error",
          message: "Post not found!"
        });
      } 

      else {
        resolve({
          status: "success",
          data: post
        });
      }         
    }, 500);

  });
}



export { getPostDetails, getPostAuthor, fetchAllPosts, fetchCommentsByPostId, findPostById };