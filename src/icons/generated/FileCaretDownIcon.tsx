import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileCaretDownIconLight as FileCaretDownIconLightClassic, FileCaretDownIconRegular as FileCaretDownIconRegularClassic, FileCaretDownIconSolid as FileCaretDownIconSolidClassic, FileCaretDownIconThin as FileCaretDownIconThinClassic } from "../static/classic/f.js";
import { FileCaretDownIconDefault as FileCaretDownIconDefaultDuotone, FileCaretDownIconLight as FileCaretDownIconLightDuotone, FileCaretDownIconRegular as FileCaretDownIconRegularDuotone, FileCaretDownIconThin as FileCaretDownIconThinDuotone } from "../static/duotone/f.js";
import { FileCaretDownIconLight as FileCaretDownIconLightSharp, FileCaretDownIconRegular as FileCaretDownIconRegularSharp, FileCaretDownIconSolid as FileCaretDownIconSolidSharp, FileCaretDownIconThin as FileCaretDownIconThinSharp } from "../static/sharp/f.js";
import { FileCaretDownIconLight as FileCaretDownIconLightSharpDuotone, FileCaretDownIconRegular as FileCaretDownIconRegularSharpDuotone, FileCaretDownIconSolid as FileCaretDownIconSolidSharpDuotone, FileCaretDownIconThin as FileCaretDownIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileCaretDownIconLightClassic,
    "regular": FileCaretDownIconRegularClassic,
    "solid": FileCaretDownIconSolidClassic,
    "thin": FileCaretDownIconThinClassic,
  },
  "duotone": {
    "default": FileCaretDownIconDefaultDuotone,
    "light": FileCaretDownIconLightDuotone,
    "regular": FileCaretDownIconRegularDuotone,
    "thin": FileCaretDownIconThinDuotone,
  },
  "sharp": {
    "light": FileCaretDownIconLightSharp,
    "regular": FileCaretDownIconRegularSharp,
    "solid": FileCaretDownIconSolidSharp,
    "thin": FileCaretDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileCaretDownIconLightSharpDuotone,
    "regular": FileCaretDownIconRegularSharpDuotone,
    "solid": FileCaretDownIconSolidSharpDuotone,
    "thin": FileCaretDownIconThinSharpDuotone,
  },
};

export const FileCaretDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
