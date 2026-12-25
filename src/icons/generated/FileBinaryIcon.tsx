import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileBinaryIconLight as FileBinaryIconLightClassic, FileBinaryIconRegular as FileBinaryIconRegularClassic, FileBinaryIconSolid as FileBinaryIconSolidClassic, FileBinaryIconThin as FileBinaryIconThinClassic } from "../static/classic/f.js";
import { FileBinaryIconDefault as FileBinaryIconDefaultDuotone, FileBinaryIconLight as FileBinaryIconLightDuotone, FileBinaryIconRegular as FileBinaryIconRegularDuotone, FileBinaryIconThin as FileBinaryIconThinDuotone } from "../static/duotone/f.js";
import { FileBinaryIconLight as FileBinaryIconLightSharp, FileBinaryIconRegular as FileBinaryIconRegularSharp, FileBinaryIconSolid as FileBinaryIconSolidSharp, FileBinaryIconThin as FileBinaryIconThinSharp } from "../static/sharp/f.js";
import { FileBinaryIconLight as FileBinaryIconLightSharpDuotone, FileBinaryIconRegular as FileBinaryIconRegularSharpDuotone, FileBinaryIconSolid as FileBinaryIconSolidSharpDuotone, FileBinaryIconThin as FileBinaryIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileBinaryIconLightClassic,
    "regular": FileBinaryIconRegularClassic,
    "solid": FileBinaryIconSolidClassic,
    "thin": FileBinaryIconThinClassic,
  },
  "duotone": {
    "default": FileBinaryIconDefaultDuotone,
    "light": FileBinaryIconLightDuotone,
    "regular": FileBinaryIconRegularDuotone,
    "thin": FileBinaryIconThinDuotone,
  },
  "sharp": {
    "light": FileBinaryIconLightSharp,
    "regular": FileBinaryIconRegularSharp,
    "solid": FileBinaryIconSolidSharp,
    "thin": FileBinaryIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileBinaryIconLightSharpDuotone,
    "regular": FileBinaryIconRegularSharpDuotone,
    "solid": FileBinaryIconSolidSharpDuotone,
    "thin": FileBinaryIconThinSharpDuotone,
  },
};

export const FileBinaryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
