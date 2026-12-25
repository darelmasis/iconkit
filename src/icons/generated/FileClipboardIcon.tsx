import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileClipboardIconLight as FileClipboardIconLightClassic, FileClipboardIconRegular as FileClipboardIconRegularClassic, FileClipboardIconSolid as FileClipboardIconSolidClassic, FileClipboardIconThin as FileClipboardIconThinClassic } from "../static/classic/f.js";
import { FileClipboardIconDefault as FileClipboardIconDefaultDuotone, FileClipboardIconLight as FileClipboardIconLightDuotone, FileClipboardIconRegular as FileClipboardIconRegularDuotone, FileClipboardIconThin as FileClipboardIconThinDuotone } from "../static/duotone/f.js";
import { FileClipboardIconLight as FileClipboardIconLightSharp, FileClipboardIconRegular as FileClipboardIconRegularSharp, FileClipboardIconSolid as FileClipboardIconSolidSharp, FileClipboardIconThin as FileClipboardIconThinSharp } from "../static/sharp/f.js";
import { FileClipboardIconLight as FileClipboardIconLightSharpDuotone, FileClipboardIconRegular as FileClipboardIconRegularSharpDuotone, FileClipboardIconSolid as FileClipboardIconSolidSharpDuotone, FileClipboardIconThin as FileClipboardIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileClipboardIconLightClassic,
    "regular": FileClipboardIconRegularClassic,
    "solid": FileClipboardIconSolidClassic,
    "thin": FileClipboardIconThinClassic,
  },
  "duotone": {
    "default": FileClipboardIconDefaultDuotone,
    "light": FileClipboardIconLightDuotone,
    "regular": FileClipboardIconRegularDuotone,
    "thin": FileClipboardIconThinDuotone,
  },
  "sharp": {
    "light": FileClipboardIconLightSharp,
    "regular": FileClipboardIconRegularSharp,
    "solid": FileClipboardIconSolidSharp,
    "thin": FileClipboardIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileClipboardIconLightSharpDuotone,
    "regular": FileClipboardIconRegularSharpDuotone,
    "solid": FileClipboardIconSolidSharpDuotone,
    "thin": FileClipboardIconThinSharpDuotone,
  },
};

export const FileClipboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
