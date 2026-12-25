import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TimesToSlotIconLight as TimesToSlotIconLightClassic, TimesToSlotIconRegular as TimesToSlotIconRegularClassic, TimesToSlotIconSolid as TimesToSlotIconSolidClassic, TimesToSlotIconThin as TimesToSlotIconThinClassic } from "../static/classic/t.js";
import { TimesToSlotIconDefault as TimesToSlotIconDefaultDuotone, TimesToSlotIconLight as TimesToSlotIconLightDuotone, TimesToSlotIconRegular as TimesToSlotIconRegularDuotone, TimesToSlotIconThin as TimesToSlotIconThinDuotone } from "../static/duotone/t.js";
import { TimesToSlotIconLight as TimesToSlotIconLightSharp, TimesToSlotIconRegular as TimesToSlotIconRegularSharp, TimesToSlotIconSolid as TimesToSlotIconSolidSharp, TimesToSlotIconThin as TimesToSlotIconThinSharp } from "../static/sharp/t.js";
import { TimesToSlotIconLight as TimesToSlotIconLightSharpDuotone, TimesToSlotIconRegular as TimesToSlotIconRegularSharpDuotone, TimesToSlotIconSolid as TimesToSlotIconSolidSharpDuotone, TimesToSlotIconThin as TimesToSlotIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TimesToSlotIconLightClassic,
    "regular": TimesToSlotIconRegularClassic,
    "solid": TimesToSlotIconSolidClassic,
    "thin": TimesToSlotIconThinClassic,
  },
  "duotone": {
    "default": TimesToSlotIconDefaultDuotone,
    "light": TimesToSlotIconLightDuotone,
    "regular": TimesToSlotIconRegularDuotone,
    "thin": TimesToSlotIconThinDuotone,
  },
  "sharp": {
    "light": TimesToSlotIconLightSharp,
    "regular": TimesToSlotIconRegularSharp,
    "solid": TimesToSlotIconSolidSharp,
    "thin": TimesToSlotIconThinSharp,
  },
  "sharp-duotone": {
    "light": TimesToSlotIconLightSharpDuotone,
    "regular": TimesToSlotIconRegularSharpDuotone,
    "solid": TimesToSlotIconSolidSharpDuotone,
    "thin": TimesToSlotIconThinSharpDuotone,
  },
};

export const TimesToSlotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
