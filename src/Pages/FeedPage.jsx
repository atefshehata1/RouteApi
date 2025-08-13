import React, { useEffect, useState } from 'react';
import GetAllPosts from '../Services/PostsService';
import { Link } from 'react-router-dom';
import LoaddingScreen from './LoaddingScreen';
import Post from '../Components/Post';



export default function FeedPage() {
    const [postList, setPostList] = useState(null);
    const [isLoadding, setIsLoadding] = useState(true)

    async function GetPosts() {
        let data = await GetAllPosts();
        console.log(data);
        setIsLoadding(false)

        if (data?.message === "success") {
            setPostList(data.posts);
        }
    }

    useEffect(() => {
        GetPosts();
    }, []);


  
        return (  
      <>

       <div className='grid gap-3 max-w-3xl  mt-15 mx-auto'>
        
       {isLoadding  ?
        <LoaddingScreen/>:
        postList.map((post)=> <Post post={post} key={post._id}  />  )
      }



       </div> 
  </>
)}


























// return (
//  <>
 
//  { postList == null ?

//   (<span className="loader "></span>)
//   :
//   ( <div className="bg-gray-100 dark:bg-gray-900 dark:text-white py-4 px-3 min-h-screen">
//     {postList.map((post) => {
//       const { _id, body, image, user: { name, photo }, comments } = post;
//       const lastComment = comments[comments.length - 1];

//       return (
//         <div
//           key={_id}
//           className="max-w-xl mx-auto mb-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm transition-all"
//         >
//           {/* Header */}
//           <div className="flex items-center p-3 border-b border-gray-200 dark:border-gray-700">
//             <img
//               className="w-8 h-8 rounded-full object-cover"
//               src={photo}
//               alt="User"
//             />
//             <div className="ml-2">
//               <h3 className="text-sm font-semibold">{name}</h3>
//               <p className="text-xs text-gray-500 dark:text-gray-400">
//                 {new Date(lastComment.createdAt).toLocaleDateString()}
//               </p>
//             </div>
//           </div>

//           {/* Body Text */}
//           <p className="px-3 py-1 text-sm leading-snug text-gray-700 dark:text-gray-200">
//             {body}
//           </p>

//           {/* Post Image */}
//           <img
//             src={image}
//             alt={body}
//             className="w-full h- object-cover rounded-lg px-3 pb-3"
//           />


//           {/* Footer */}
//           <div className="flex justify-between items-center px-3 py-1 border-t border-gray-200 dark:border-gray-700 text-sm">
//             <span>{comments.length} comments</span>
//            <Link to={`/postsDetails/${post._id}`} className='text-blue-600'>see post details </Link>

//           </div>

//           {/* Last Comment */}
//           <div className="flex items-start gap-3 px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-b-lg">
//             <img
//               className="w-7 h-7 rounded-full object-cover"
//               src={
//                 photo
//                   ? `https://linked-posts.routemisr.com/uploads/${photo}`
//                   : "/public/pngtree-man-avatar-image-for-profile-png-image_13001877.png"
//               }
//               alt="Comment User"
//             />
//             <div>
//               <h4 className="text-xs font-medium">{lastComment.commentCreator.name}</h4>
//               <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-1">
//                 {new Date(lastComment.createdAt).toLocaleDateString()}
//               </p>
//               <p className="text-sm text-gray-800 dark:text-gray-100">
//                 {lastComment.content}
//               </p>
//             </div>

//           </div>
//         </div>
//       );
//     })}
//   </div>)}
 
//  </>
// );


// }
