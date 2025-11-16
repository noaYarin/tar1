export default function LikeDisplay(props) {
  return (
    <>
      <p>Liked : {props.likeCount}</p>
      <p>
        {props.isLiked
          ? "You liked this post"
          : "You havent liked this post yet"}
      </p>
    </>
  );
}
