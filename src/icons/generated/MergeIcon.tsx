import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MergeIconLight as MergeIconLightClassic, MergeIconRegular as MergeIconRegularClassic, MergeIconSolid as MergeIconSolidClassic, MergeIconThin as MergeIconThinClassic } from "../static/classic/m.js";
import { MergeIconDefault as MergeIconDefaultDuotone, MergeIconLight as MergeIconLightDuotone, MergeIconRegular as MergeIconRegularDuotone, MergeIconThin as MergeIconThinDuotone } from "../static/duotone/m.js";
import { MergeIconLight as MergeIconLightSharp, MergeIconRegular as MergeIconRegularSharp, MergeIconSolid as MergeIconSolidSharp, MergeIconThin as MergeIconThinSharp } from "../static/sharp/m.js";
import { MergeIconLight as MergeIconLightSharpDuotone, MergeIconRegular as MergeIconRegularSharpDuotone, MergeIconSolid as MergeIconSolidSharpDuotone, MergeIconThin as MergeIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MergeIconLightClassic,
    "regular": MergeIconRegularClassic,
    "solid": MergeIconSolidClassic,
    "thin": MergeIconThinClassic,
  },
  "duotone": {
    "default": MergeIconDefaultDuotone,
    "light": MergeIconLightDuotone,
    "regular": MergeIconRegularDuotone,
    "thin": MergeIconThinDuotone,
  },
  "sharp": {
    "light": MergeIconLightSharp,
    "regular": MergeIconRegularSharp,
    "solid": MergeIconSolidSharp,
    "thin": MergeIconThinSharp,
  },
  "sharp-duotone": {
    "light": MergeIconLightSharpDuotone,
    "regular": MergeIconRegularSharpDuotone,
    "solid": MergeIconSolidSharpDuotone,
    "thin": MergeIconThinSharpDuotone,
  },
};

export const MergeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
