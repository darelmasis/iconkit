import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileCssIconLight as FileCssIconLightClassic, FileCssIconRegular as FileCssIconRegularClassic, FileCssIconSolid as FileCssIconSolidClassic, FileCssIconThin as FileCssIconThinClassic } from "../static/classic/f.js";
import { FileCssIconDefault as FileCssIconDefaultDuotone, FileCssIconLight as FileCssIconLightDuotone, FileCssIconRegular as FileCssIconRegularDuotone, FileCssIconThin as FileCssIconThinDuotone } from "../static/duotone/f.js";
import { FileCssIconLight as FileCssIconLightSharp, FileCssIconRegular as FileCssIconRegularSharp, FileCssIconSolid as FileCssIconSolidSharp, FileCssIconThin as FileCssIconThinSharp } from "../static/sharp/f.js";
import { FileCssIconLight as FileCssIconLightSharpDuotone, FileCssIconRegular as FileCssIconRegularSharpDuotone, FileCssIconSolid as FileCssIconSolidSharpDuotone, FileCssIconThin as FileCssIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileCssIconLightClassic,
    "regular": FileCssIconRegularClassic,
    "solid": FileCssIconSolidClassic,
    "thin": FileCssIconThinClassic,
  },
  "duotone": {
    "default": FileCssIconDefaultDuotone,
    "light": FileCssIconLightDuotone,
    "regular": FileCssIconRegularDuotone,
    "thin": FileCssIconThinDuotone,
  },
  "sharp": {
    "light": FileCssIconLightSharp,
    "regular": FileCssIconRegularSharp,
    "solid": FileCssIconSolidSharp,
    "thin": FileCssIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileCssIconLightSharpDuotone,
    "regular": FileCssIconRegularSharpDuotone,
    "solid": FileCssIconSolidSharpDuotone,
    "thin": FileCssIconThinSharpDuotone,
  },
};

export const FileCssIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
