import { forwardRef } from "react";
import type { ReactNode } from "react";
import type { IconProps } from "./icon.types.js";

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export interface IconBaseProps extends IconProps {
  viewBox: string;
  children?: ReactNode;
  html?: string;
}

export const IconBase = forwardRef<SVGSVGElement, IconBaseProps>(
  (
    {
      size = 24,
      color = "currentColor",
      viewBox,
      children,
      html,
      title,
      fill,
      width,
      height,
      role,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledBy,
      "aria-hidden": ariaHidden,
      dangerouslySetInnerHTML: consumerHtml,
      ...props
    },
    ref,
  ) => {
    const labelled = ariaLabel || ariaLabelledBy || title;
    const htmlContent = html === undefined
      ? undefined
      : `${title ? `<title>${escapeXml(title)}</title>` : ""}${html}`;

    return (
      <svg
        {...props}
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={width ?? size}
        height={height ?? size}
        viewBox={viewBox}
        fill={fill ?? "none"}
        color={color}
        role={role ?? (labelled ? "img" : undefined)}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-hidden={ariaHidden ?? (labelled ? undefined : true)}
        dangerouslySetInnerHTML={htmlContent === undefined ? consumerHtml : { __html: htmlContent }}
      >
        {html === undefined ? (
          <>
            {title ? <title>{title}</title> : null}
            {children}
          </>
        ) : null}
      </svg>
    );
  },
);

IconBase.displayName = "IconBase";
