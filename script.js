const reels = [
  {
    ismuted : true,
    username: "rahul_dev",
    likeCount: 12450,
    isLiked: true,
    commentCount: 320,
    shareCount: 87,
    isFollowed: false,
    caption: "Late night coding vibes 💻🔥",
    video: "./Reels/1 reel.mp4",
    userProfile: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d"
  },
  {
    ismuted : true,
    username: "travel_with_riya",
    likeCount: 9820,
    isLiked: true,
    commentCount: 210,
    shareCount: 56,
    isFollowed: false,
    caption: "Jaipur sunsets are magical 🌅",
    video: "./Reels/3 reel.mp4",
    userProfile: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
  },
  {
    ismuted : true,
    username: "fit_tarun",
    likeCount: 15300,
    isLiked: false,
    commentCount: 450,
    shareCount: 120,
    isFollowed: true,
    caption: "Consistency beats motivation 💪",
    video: "./Reels/2 reel.mp4",
    userProfile: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39"
  },
  {
    ismuted : true,
    username: "foodie_ankit",
    likeCount: 7650,
    isLiked: false,
    commentCount: 180,
    shareCount: 42,
    isFollowed: false,
    caption: "Street food >>> everything 🤤",
    video: "./Reels/4 reel.mp4",
    userProfile: "https://images.unsplash.com/photo-1527980965255-d3b416303d12"
  },
  {
    ismuted : true,
    username: "uiux_neha",
    likeCount: 11200,
    isLiked: true,
    commentCount: 290,
    shareCount: 95,
    isFollowed: true,
    caption: "Clean UI is underrated ✨",
    video: "./Reels/5 reel.mp4",
    userProfile: "https://images.unsplash.com/photo-1494790108377-be9c29b29330"
  },
  {
    ismuted : true,
    username: "nature_shots",
    likeCount: 18600,
    isLiked: true,
    commentCount: 520,
    shareCount: 210,
    isFollowed: false,
    caption: "Peace begins in nature 🌿",
    video: "./Reels/6 reel.mp4",
    userProfile: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
  },
  {
    ismuted : true,
    username: "music_mania",
    likeCount: 8900,
    isLiked: false,
    commentCount: 145,
    shareCount: 60,
    isFollowed: false,
    caption: "Headphones on, world off 🎧",
    video: "./Reels/7 reel.mp4",
    userProfile: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61"
  },
  {
    ismuted : true,
    username: "startup_diaries",
    likeCount: 13400,
    isLiked: true,
    commentCount: 310,
    shareCount: 140,
    isFollowed: true,
    caption: "Building dreams, one bug at a time 🚀",
    video: "./Reels/8 reel.mp4",
    userProfile: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef"
  },
  {
    ismuted : true,
    username: "cinema_love",
    likeCount: 6700,
    isLiked: false,
    commentCount: 98,
    shareCount: 33,
    isFollowed: false,
    caption: "This scene still gives goosebumps 🎬",
    video: "./Reels/9 reel.mp4",
    userProfile: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91"
  },
  {
    ismuted : true,
    username: "daily_quotes",
    likeCount: 20100,
    isLiked: true,
    commentCount: 640,
    shareCount: 330,
    isFollowed: true,
    caption: "Believe in yourself. Always. 💙",
    video: "./Reels/10 reel.mp4",
    userProfile: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde"
  }
];

let allReels = document.querySelector('.allreels');

function addData(){
  let sum = '';
  reels.forEach(function (elem,idx){
    sum = sum + `              <div class="reel">
                    <video autoplay loop ${elem.ismuted?'muted' : '' } src="${elem.video}"></video>
                    <div class="mute" id=${idx}><i class="ri-volume-mute-line"></i></div>
                    <div class="bottom">
                        <div class="user">
                        <img src="${elem.userProfile}" alt="">
                            <h4>"${elem.username}"</h4>
                            <button id=${idx} class="follow">"${elem.isFollowed ? 'Unfollow' : 'Follow'}</button>
                        </div>
                        <h3>"${elem.caption}"</h3>
                        <div class="right">
                            <div  id=${idx} class="like">
                                <h4 class="like icon icon">${elem.isLiked ? '<i class="love ri-heart-3-fill"></i>' : '<i class="ri-heart-3-line"></i>'}</h4>
                                <h6>"${elem.likeCount}"</h6>
                            </div>
                            <div class="comment">
                                <h4 class="comment-icon icon"><i class="ri-chat-3-line"></i></h4>
                                <h6>"${elem.commentCount}</h6>
                            </div>
                            <div class="share">
                                <h4 class="share-icon icon"><i class="ri-share-forward-line"></i></h4>
                                <h6>"${elem.shareCount}"</h6>
                            </div>
                        </div>
                    </div>
                </div>`
 });
  allReels.innerHTML = sum;
}

addData();

allReels.addEventListener('click', function (dets) {
  if(dets.target.className == 'like'){
    if(!reels[dets.target.id].isLiked){
      reels[dets.target.id].likeCount++;
      reels[dets.target.id].isLiked = true;
    }else{
      reels[dets.target.id].likeCount--;
      reels[dets.target.id].isLiked = false;
    } 

    addData();

  }if(dets.target.className == 'follow'){
    if(!reels[dets.target.id].isFollowed){
      reels[dets.target.id].isFollowed = true;
    }else {
    reels[dets.target.id].isFollowed = false;
  }
    addData();
}
if(dets.target.className == 'mute'){
    if(!reels[dets.target.id].ismuted){
      reels[dets.target.id].ismuted = true;
    }else {
    reels[dets.target.id].ismuted = false;
  }
  addData();
}



});















