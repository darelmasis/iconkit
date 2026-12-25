import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PostageStampIconLight as PostageStampIconLightClassic, PostageStampIconRegular as PostageStampIconRegularClassic, PostageStampIconSolid as PostageStampIconSolidClassic, PostageStampIconThin as PostageStampIconThinClassic } from "../static/classic/p.js";
import { PostageStampIconDefault as PostageStampIconDefaultDuotone, PostageStampIconLight as PostageStampIconLightDuotone, PostageStampIconRegular as PostageStampIconRegularDuotone, PostageStampIconThin as PostageStampIconThinDuotone } from "../static/duotone/p.js";
import { PostageStampIconLight as PostageStampIconLightSharp, PostageStampIconRegular as PostageStampIconRegularSharp, PostageStampIconSolid as PostageStampIconSolidSharp, PostageStampIconThin as PostageStampIconThinSharp } from "../static/sharp/p.js";
import { PostageStampIconLight as PostageStampIconLightSharpDuotone, PostageStampIconRegular as PostageStampIconRegularSharpDuotone, PostageStampIconSolid as PostageStampIconSolidSharpDuotone, PostageStampIconThin as PostageStampIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PostageStampIconLightClassic,
    "regular": PostageStampIconRegularClassic,
    "solid": PostageStampIconSolidClassic,
    "thin": PostageStampIconThinClassic,
  },
  "duotone": {
    "default": PostageStampIconDefaultDuotone,
    "light": PostageStampIconLightDuotone,
    "regular": PostageStampIconRegularDuotone,
    "thin": PostageStampIconThinDuotone,
  },
  "sharp": {
    "light": PostageStampIconLightSharp,
    "regular": PostageStampIconRegularSharp,
    "solid": PostageStampIconSolidSharp,
    "thin": PostageStampIconThinSharp,
  },
  "sharp-duotone": {
    "light": PostageStampIconLightSharpDuotone,
    "regular": PostageStampIconRegularSharpDuotone,
    "solid": PostageStampIconSolidSharpDuotone,
    "thin": PostageStampIconThinSharpDuotone,
  },
};

export const PostageStampIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
