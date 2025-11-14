const posts = [
	{ id: 101, title: "Asynchronous JavaScript Fundamentals", author: "Ali Kaya" },
	{ id: 102, title: "Secure API Development in Node.js", author: "Buse Demir" },
	{ id: 103, title: "Performance Optimization with React Hooks", author: "Cem Yılmaz" },
	{ id: 104, title: "Comparing CSS Grid and Flexbox", author: "Ali Kaya" }
];



const comments = [
	{ id: 1, postId: 101, text: "This article is very informative, thanks!" },
	{ id: 2, postId: 101, text: "Are there more resources about asynchronous JavaScript?" },
	{ id: 3, postId: 102, text: "Building APIs with Node.js is great!" },
	{ id: 4, postId: 103, text: "Could you share examples related to React Hooks?" },
	{ id: 5, postId: 104, text: "You summarized the differences between CSS Grid and Flexbox very well." }
];



export { posts, comments }; 