import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BlogIconLight as BlogIconLightClassic, BlogIconRegular as BlogIconRegularClassic, BlogIconSolid as BlogIconSolidClassic, BlogIconThin as BlogIconThinClassic } from "../static/classic/b.js";
import { BlogIconDefault as BlogIconDefaultDuotone, BlogIconLight as BlogIconLightDuotone, BlogIconRegular as BlogIconRegularDuotone, BlogIconThin as BlogIconThinDuotone } from "../static/duotone/b.js";
import { BlogIconLight as BlogIconLightSharp, BlogIconRegular as BlogIconRegularSharp, BlogIconSolid as BlogIconSolidSharp, BlogIconThin as BlogIconThinSharp } from "../static/sharp/b.js";
import { BlogIconLight as BlogIconLightSharpDuotone, BlogIconRegular as BlogIconRegularSharpDuotone, BlogIconSolid as BlogIconSolidSharpDuotone, BlogIconThin as BlogIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BlogIconLightClassic,
    "regular": BlogIconRegularClassic,
    "solid": BlogIconSolidClassic,
    "thin": BlogIconThinClassic,
  },
  "duotone": {
    "default": BlogIconDefaultDuotone,
    "light": BlogIconLightDuotone,
    "regular": BlogIconRegularDuotone,
    "thin": BlogIconThinDuotone,
  },
  "sharp": {
    "light": BlogIconLightSharp,
    "regular": BlogIconRegularSharp,
    "solid": BlogIconSolidSharp,
    "thin": BlogIconThinSharp,
  },
  "sharp-duotone": {
    "light": BlogIconLightSharpDuotone,
    "regular": BlogIconRegularSharpDuotone,
    "solid": BlogIconSolidSharpDuotone,
    "thin": BlogIconThinSharpDuotone,
  },
};

export const BlogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
