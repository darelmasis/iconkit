import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileDashedLineIconLight as FileDashedLineIconLightClassic, FileDashedLineIconRegular as FileDashedLineIconRegularClassic, FileDashedLineIconSolid as FileDashedLineIconSolidClassic, FileDashedLineIconThin as FileDashedLineIconThinClassic } from "../static/classic/f.js";
import { FileDashedLineIconDefault as FileDashedLineIconDefaultDuotone, FileDashedLineIconLight as FileDashedLineIconLightDuotone, FileDashedLineIconRegular as FileDashedLineIconRegularDuotone, FileDashedLineIconThin as FileDashedLineIconThinDuotone } from "../static/duotone/f.js";
import { FileDashedLineIconLight as FileDashedLineIconLightSharp, FileDashedLineIconRegular as FileDashedLineIconRegularSharp, FileDashedLineIconSolid as FileDashedLineIconSolidSharp, FileDashedLineIconThin as FileDashedLineIconThinSharp } from "../static/sharp/f.js";
import { FileDashedLineIconLight as FileDashedLineIconLightSharpDuotone, FileDashedLineIconRegular as FileDashedLineIconRegularSharpDuotone, FileDashedLineIconSolid as FileDashedLineIconSolidSharpDuotone, FileDashedLineIconThin as FileDashedLineIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileDashedLineIconLightClassic,
    "regular": FileDashedLineIconRegularClassic,
    "solid": FileDashedLineIconSolidClassic,
    "thin": FileDashedLineIconThinClassic,
  },
  "duotone": {
    "default": FileDashedLineIconDefaultDuotone,
    "light": FileDashedLineIconLightDuotone,
    "regular": FileDashedLineIconRegularDuotone,
    "thin": FileDashedLineIconThinDuotone,
  },
  "sharp": {
    "light": FileDashedLineIconLightSharp,
    "regular": FileDashedLineIconRegularSharp,
    "solid": FileDashedLineIconSolidSharp,
    "thin": FileDashedLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileDashedLineIconLightSharpDuotone,
    "regular": FileDashedLineIconRegularSharpDuotone,
    "solid": FileDashedLineIconSolidSharpDuotone,
    "thin": FileDashedLineIconThinSharpDuotone,
  },
};

export const FileDashedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
