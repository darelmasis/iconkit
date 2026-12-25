import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileImageIconLight as FileImageIconLightClassic, FileImageIconRegular as FileImageIconRegularClassic, FileImageIconSolid as FileImageIconSolidClassic, FileImageIconThin as FileImageIconThinClassic } from "../static/classic/f.js";
import { FileImageIconDefault as FileImageIconDefaultDuotone, FileImageIconLight as FileImageIconLightDuotone, FileImageIconRegular as FileImageIconRegularDuotone, FileImageIconThin as FileImageIconThinDuotone } from "../static/duotone/f.js";
import { FileImageIconLight as FileImageIconLightSharp, FileImageIconRegular as FileImageIconRegularSharp, FileImageIconSolid as FileImageIconSolidSharp, FileImageIconThin as FileImageIconThinSharp } from "../static/sharp/f.js";
import { FileImageIconLight as FileImageIconLightSharpDuotone, FileImageIconRegular as FileImageIconRegularSharpDuotone, FileImageIconSolid as FileImageIconSolidSharpDuotone, FileImageIconThin as FileImageIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileImageIconLightClassic,
    "regular": FileImageIconRegularClassic,
    "solid": FileImageIconSolidClassic,
    "thin": FileImageIconThinClassic,
  },
  "duotone": {
    "default": FileImageIconDefaultDuotone,
    "light": FileImageIconLightDuotone,
    "regular": FileImageIconRegularDuotone,
    "thin": FileImageIconThinDuotone,
  },
  "sharp": {
    "light": FileImageIconLightSharp,
    "regular": FileImageIconRegularSharp,
    "solid": FileImageIconSolidSharp,
    "thin": FileImageIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileImageIconLightSharpDuotone,
    "regular": FileImageIconRegularSharpDuotone,
    "solid": FileImageIconSolidSharpDuotone,
    "thin": FileImageIconThinSharpDuotone,
  },
};

export const FileImageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
