import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TagsIconLight as TagsIconLightClassic, TagsIconRegular as TagsIconRegularClassic, TagsIconSolid as TagsIconSolidClassic, TagsIconThin as TagsIconThinClassic } from "../static/classic/t.js";
import { TagsIconDefault as TagsIconDefaultDuotone, TagsIconLight as TagsIconLightDuotone, TagsIconRegular as TagsIconRegularDuotone, TagsIconThin as TagsIconThinDuotone } from "../static/duotone/t.js";
import { TagsIconLight as TagsIconLightSharp, TagsIconRegular as TagsIconRegularSharp, TagsIconSolid as TagsIconSolidSharp, TagsIconThin as TagsIconThinSharp } from "../static/sharp/t.js";
import { TagsIconLight as TagsIconLightSharpDuotone, TagsIconRegular as TagsIconRegularSharpDuotone, TagsIconSolid as TagsIconSolidSharpDuotone, TagsIconThin as TagsIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TagsIconLightClassic,
    "regular": TagsIconRegularClassic,
    "solid": TagsIconSolidClassic,
    "thin": TagsIconThinClassic,
  },
  "duotone": {
    "default": TagsIconDefaultDuotone,
    "light": TagsIconLightDuotone,
    "regular": TagsIconRegularDuotone,
    "thin": TagsIconThinDuotone,
  },
  "sharp": {
    "light": TagsIconLightSharp,
    "regular": TagsIconRegularSharp,
    "solid": TagsIconSolidSharp,
    "thin": TagsIconThinSharp,
  },
  "sharp-duotone": {
    "light": TagsIconLightSharpDuotone,
    "regular": TagsIconRegularSharpDuotone,
    "solid": TagsIconSolidSharpDuotone,
    "thin": TagsIconThinSharpDuotone,
  },
};

export const TagsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
