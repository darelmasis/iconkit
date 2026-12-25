import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileXmlIconLight as FileXmlIconLightClassic, FileXmlIconRegular as FileXmlIconRegularClassic, FileXmlIconSolid as FileXmlIconSolidClassic, FileXmlIconThin as FileXmlIconThinClassic } from "../static/classic/f.js";
import { FileXmlIconDefault as FileXmlIconDefaultDuotone, FileXmlIconLight as FileXmlIconLightDuotone, FileXmlIconRegular as FileXmlIconRegularDuotone, FileXmlIconThin as FileXmlIconThinDuotone } from "../static/duotone/f.js";
import { FileXmlIconLight as FileXmlIconLightSharp, FileXmlIconRegular as FileXmlIconRegularSharp, FileXmlIconSolid as FileXmlIconSolidSharp, FileXmlIconThin as FileXmlIconThinSharp } from "../static/sharp/f.js";
import { FileXmlIconLight as FileXmlIconLightSharpDuotone, FileXmlIconRegular as FileXmlIconRegularSharpDuotone, FileXmlIconSolid as FileXmlIconSolidSharpDuotone, FileXmlIconThin as FileXmlIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileXmlIconLightClassic,
    "regular": FileXmlIconRegularClassic,
    "solid": FileXmlIconSolidClassic,
    "thin": FileXmlIconThinClassic,
  },
  "duotone": {
    "default": FileXmlIconDefaultDuotone,
    "light": FileXmlIconLightDuotone,
    "regular": FileXmlIconRegularDuotone,
    "thin": FileXmlIconThinDuotone,
  },
  "sharp": {
    "light": FileXmlIconLightSharp,
    "regular": FileXmlIconRegularSharp,
    "solid": FileXmlIconSolidSharp,
    "thin": FileXmlIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileXmlIconLightSharpDuotone,
    "regular": FileXmlIconRegularSharpDuotone,
    "solid": FileXmlIconSolidSharpDuotone,
    "thin": FileXmlIconThinSharpDuotone,
  },
};

export const FileXmlIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
