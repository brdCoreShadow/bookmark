import * as SC from "./BookmarkStyled";

import bookmarkPic from "../../assets/images/illustration-features-tab-1.svg"

const Bookmark: React.FC = () => {
  return (
    <SC.BookmarkCon>
      <SC.PicThumb>
        <img src={bookmarkPic} alt="bookmarkPic" />
      </SC.PicThumb>
      <SC.ContentCon>
        <h3>Bookmark in one click</h3>
        <p>
          Organize your bookmarks however you like. Our simple drag-and-drop
          interface gives you complete control over how you manage your
          favourite sites.
        </p>
        <button>More Info</button>
      </SC.ContentCon>
    </SC.BookmarkCon>
  );
};

export default Bookmark;
