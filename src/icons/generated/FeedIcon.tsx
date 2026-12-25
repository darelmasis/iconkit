import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FeedIconLight as FeedIconLightClassic, FeedIconRegular as FeedIconRegularClassic, FeedIconSolid as FeedIconSolidClassic, FeedIconThin as FeedIconThinClassic } from "../static/classic/f.js";
import { FeedIconDefault as FeedIconDefaultDuotone, FeedIconLight as FeedIconLightDuotone, FeedIconRegular as FeedIconRegularDuotone, FeedIconThin as FeedIconThinDuotone } from "../static/duotone/f.js";
import { FeedIconLight as FeedIconLightSharp, FeedIconRegular as FeedIconRegularSharp, FeedIconSolid as FeedIconSolidSharp, FeedIconThin as FeedIconThinSharp } from "../static/sharp/f.js";
import { FeedIconLight as FeedIconLightSharpDuotone, FeedIconRegular as FeedIconRegularSharpDuotone, FeedIconSolid as FeedIconSolidSharpDuotone, FeedIconThin as FeedIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FeedIconLightClassic,
    "regular": FeedIconRegularClassic,
    "solid": FeedIconSolidClassic,
    "thin": FeedIconThinClassic,
  },
  "duotone": {
    "default": FeedIconDefaultDuotone,
    "light": FeedIconLightDuotone,
    "regular": FeedIconRegularDuotone,
    "thin": FeedIconThinDuotone,
  },
  "sharp": {
    "light": FeedIconLightSharp,
    "regular": FeedIconRegularSharp,
    "solid": FeedIconSolidSharp,
    "thin": FeedIconThinSharp,
  },
  "sharp-duotone": {
    "light": FeedIconLightSharpDuotone,
    "regular": FeedIconRegularSharpDuotone,
    "solid": FeedIconSolidSharpDuotone,
    "thin": FeedIconThinSharpDuotone,
  },
};

export const FeedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
