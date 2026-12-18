import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import AppIcon from "../icons";

const ExpandableMarkdown = ({ content, isRtl = false, maxLength = 350 }) => {
  const [expanded, setExpanded] = useState(false);

  if (!content) return null;

  const isLong = content.length > maxLength;

  const readLess = isRtl ? "نمایش کمتر" : "Read Less";
  const readMore = isRtl ? "نمایش بیشتر" : "Read More";

  const visibleContent = expanded || !isLong
    ? content
    : `${content.substring(0, maxLength).trimEnd()}...`;

  return (
    <div className="expandable-markdown">
      <ReactMarkdown remarkPlugins={[remarkBreaks]}>
        {visibleContent}
      </ReactMarkdown>

      {isLong && (
        <button type="button" className={"read-more-button " + (isRtl ? "read-more-button-rtl" : "read-more-button-ltr")} onClick={() => setExpanded(prev => !prev)}>
          <span className="read-more-arrow">
            <AppIcon name="readMore-Loop" />
          </span>
          {expanded ? readLess : readMore}
        </button>
      )}
    </div>
  );
};

export default ExpandableMarkdown;