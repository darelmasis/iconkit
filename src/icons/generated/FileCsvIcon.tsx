import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileCsvIconLight as FileCsvIconLightClassic, FileCsvIconRegular as FileCsvIconRegularClassic, FileCsvIconSolid as FileCsvIconSolidClassic, FileCsvIconThin as FileCsvIconThinClassic } from "../static/classic/f.js";
import { FileCsvIconDefault as FileCsvIconDefaultDuotone, FileCsvIconLight as FileCsvIconLightDuotone, FileCsvIconRegular as FileCsvIconRegularDuotone, FileCsvIconThin as FileCsvIconThinDuotone } from "../static/duotone/f.js";
import { FileCsvIconLight as FileCsvIconLightSharp, FileCsvIconRegular as FileCsvIconRegularSharp, FileCsvIconSolid as FileCsvIconSolidSharp, FileCsvIconThin as FileCsvIconThinSharp } from "../static/sharp/f.js";
import { FileCsvIconLight as FileCsvIconLightSharpDuotone, FileCsvIconRegular as FileCsvIconRegularSharpDuotone, FileCsvIconSolid as FileCsvIconSolidSharpDuotone, FileCsvIconThin as FileCsvIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileCsvIconLightClassic,
    "regular": FileCsvIconRegularClassic,
    "solid": FileCsvIconSolidClassic,
    "thin": FileCsvIconThinClassic,
  },
  "duotone": {
    "default": FileCsvIconDefaultDuotone,
    "light": FileCsvIconLightDuotone,
    "regular": FileCsvIconRegularDuotone,
    "thin": FileCsvIconThinDuotone,
  },
  "sharp": {
    "light": FileCsvIconLightSharp,
    "regular": FileCsvIconRegularSharp,
    "solid": FileCsvIconSolidSharp,
    "thin": FileCsvIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileCsvIconLightSharpDuotone,
    "regular": FileCsvIconRegularSharpDuotone,
    "solid": FileCsvIconSolidSharpDuotone,
    "thin": FileCsvIconThinSharpDuotone,
  },
};

export const FileCsvIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
