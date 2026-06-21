const reels = [
  {
    username: "alex_world",
    userprofile: "img1.jpg",
    caption: "Morning vibes",
    likeCount: 342,
    commentCount: 18,
    shareCount: 5,
    isLiked: true,
    isFollowed: true,
    video: "Reels/vid2.mp4"
  },
  {
    username: "travelwithmia",
    userprofile: "img2.jpg",
    caption: "Beach days are the best",
    likeCount: 1021,
    commentCount: 47,
    shareCount: 12,
    isLiked: false,
    isFollowed: true,
    video: "Reels/vid1.mp4"
  },
  {
    username: "tech_guru",
    userprofile: "img4.jpeg",
    caption: "New gadget review incoming!",
    likeCount: 540,
    commentCount: 32,
    shareCount: 8,
    isLiked: true,
    isFollowed: false,
    video: "Reels/vid3.mp4"
  },
  {
    username: "foodielife",
    userprofile: "img2.jpg",
    caption: "Best pasta in town",
    likeCount: 890,
    commentCount: 67,
    shareCount: 14,
    isLiked: false,
    isFollowed: true,
    video: "Reels/vid4.mp4"
  },
  {
    username: "petlover",
    userprofile: "img4.jpeg",
    caption: "My dog learned a new trick!",
    likeCount: 720,
    commentCount: 23,
    shareCount: 9,
    isLiked: true,
    isFollowed: true,
    video: "Reels/vid5.mp4"
  },
  {
    username: "fitness_daily",
    userprofile: "img2.jpg",
    caption: "Quick workout routine",
    likeCount: 430,
    commentCount: 16,
    shareCount: 6,
    isLiked: false,
    isFollowed: false,
    video: "Reels/vid2.mp4"
  },
  
  {
    username: "gaming_zone",
    userprofile: "img4.jpeg",
    caption: "Insane clutch moment",
    likeCount: 1320,
    commentCount: 88,
    shareCount: 33,
    isLiked: false,
    isFollowed: false,
    video: "Reels/vid3.mp4"
  }
  
];
  var sum = ''        
reels.forEach(function (elem)  {
  sum = sum + `<div class="reel">

                <video autoplay loop muted src="${elem.video}"></video>
                <div class="bottom">
                    <div class="user">
                       <img src="${elem.userprofile}" alt="">
                        <h4>${elem.username}</h4>
                        <button>${elem.isFollowed?'Unfollow':'Follow'}</button>
                    </div>
                <h3>${elem.caption}</h3>
                </div>
                <div class="right">
                    <div class="like">
                        <h4 class="like-icon icon">${elem.isLiked?'<i class=" love ri-heart-fill"></i>':'<i class="ri-heart-fill"></i>'}</h4>
                        <h6>${elem.likeCount}</h6>    
                    </div>
                    <div class="comment">
                        <h4 class="comment-icon icon"><i class="ri-chat-1-line"></i></h4>
                        <h6>${elem.commentCount}</h6>   
                    </div>
                    <div class="share">
                        <h4 class="share-icon icon"><i class="ri-share-forward-line"></i></h4>
                        <h6>${elem.shareCount}</h6>   
                    </div>
                    <div class="menu">
                        <h4 class="menu-icon icon"><i class="ri-more-2-line"></i></h4>
                           
                    </div>
                </div>
              </div>`



  // sum = sum +  `</div>
  //                   <div class="menu"><div class="reel">
  //               <img class="main-img" src="img1.jpg" alt="">
  //               <div class="bottom">
  //                   <div class="user">
  //                      <img src="img2.jpg" alt="">
  //                       <h4>kavya.thakur</h4>
  //                       <button>Follow</button>
  //                   </div>
  //               <h3>E-commerce changes: adapting to the future #shorts</h3>
  //               </div>
  //               <div class="right">
  //                   <div class="like">
  //                       <h4 class="like-icon icon"><i class="ri-heart-line"></i></h4>
  //                       <h6>100</h6>    
  //                   </div>
  //                   <div class="comment">
  //                       <h4 class="comment-icon icon"><i class="ri-chat-1-line"></i></h4>
  //                       <h6>70</h6>   
  //                   </div>
  //                   <div class="share">
  //                       <h4 class="share-icon icon"><i class="ri-share-forward-line"></i></h4>
  //                       <h6>60</h6>  
  //                       <h4 class="menu-icon icon"><i class="ri-more-2-line"></i></h4>
                           
  //                   </div>
  //               </div>
  //             </div>`
                 
})

 var allReels = document.querySelector('.all-reels')

allReels.innerHTML = sum




