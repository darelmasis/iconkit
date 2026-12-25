import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentNodesIconLight as CommentNodesIconLightClassic, CommentNodesIconRegular as CommentNodesIconRegularClassic, CommentNodesIconSolid as CommentNodesIconSolidClassic, CommentNodesIconThin as CommentNodesIconThinClassic } from "../static/classic/c.js";
import { CommentNodesIconDefault as CommentNodesIconDefaultDuotone, CommentNodesIconLight as CommentNodesIconLightDuotone, CommentNodesIconRegular as CommentNodesIconRegularDuotone, CommentNodesIconThin as CommentNodesIconThinDuotone } from "../static/duotone/c.js";
import { CommentNodesIconLight as CommentNodesIconLightSharp, CommentNodesIconRegular as CommentNodesIconRegularSharp, CommentNodesIconSolid as CommentNodesIconSolidSharp, CommentNodesIconThin as CommentNodesIconThinSharp } from "../static/sharp/c.js";
import { CommentNodesIconLight as CommentNodesIconLightSharpDuotone, CommentNodesIconRegular as CommentNodesIconRegularSharpDuotone, CommentNodesIconSolid as CommentNodesIconSolidSharpDuotone, CommentNodesIconThin as CommentNodesIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentNodesIconLightClassic,
    "regular": CommentNodesIconRegularClassic,
    "solid": CommentNodesIconSolidClassic,
    "thin": CommentNodesIconThinClassic,
  },
  "duotone": {
    "default": CommentNodesIconDefaultDuotone,
    "light": CommentNodesIconLightDuotone,
    "regular": CommentNodesIconRegularDuotone,
    "thin": CommentNodesIconThinDuotone,
  },
  "sharp": {
    "light": CommentNodesIconLightSharp,
    "regular": CommentNodesIconRegularSharp,
    "solid": CommentNodesIconSolidSharp,
    "thin": CommentNodesIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentNodesIconLightSharpDuotone,
    "regular": CommentNodesIconRegularSharpDuotone,
    "solid": CommentNodesIconSolidSharpDuotone,
    "thin": CommentNodesIconThinSharpDuotone,
  },
};

export const CommentNodesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
