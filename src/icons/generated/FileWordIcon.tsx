import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileWordIconLight as FileWordIconLightClassic, FileWordIconRegular as FileWordIconRegularClassic, FileWordIconSolid as FileWordIconSolidClassic, FileWordIconThin as FileWordIconThinClassic } from "../static/classic/f.js";
import { FileWordIconDefault as FileWordIconDefaultDuotone, FileWordIconLight as FileWordIconLightDuotone, FileWordIconRegular as FileWordIconRegularDuotone, FileWordIconThin as FileWordIconThinDuotone } from "../static/duotone/f.js";
import { FileWordIconLight as FileWordIconLightSharp, FileWordIconRegular as FileWordIconRegularSharp, FileWordIconSolid as FileWordIconSolidSharp, FileWordIconThin as FileWordIconThinSharp } from "../static/sharp/f.js";
import { FileWordIconLight as FileWordIconLightSharpDuotone, FileWordIconRegular as FileWordIconRegularSharpDuotone, FileWordIconSolid as FileWordIconSolidSharpDuotone, FileWordIconThin as FileWordIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileWordIconLightClassic,
    "regular": FileWordIconRegularClassic,
    "solid": FileWordIconSolidClassic,
    "thin": FileWordIconThinClassic,
  },
  "duotone": {
    "default": FileWordIconDefaultDuotone,
    "light": FileWordIconLightDuotone,
    "regular": FileWordIconRegularDuotone,
    "thin": FileWordIconThinDuotone,
  },
  "sharp": {
    "light": FileWordIconLightSharp,
    "regular": FileWordIconRegularSharp,
    "solid": FileWordIconSolidSharp,
    "thin": FileWordIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileWordIconLightSharpDuotone,
    "regular": FileWordIconRegularSharpDuotone,
    "solid": FileWordIconSolidSharpDuotone,
    "thin": FileWordIconThinSharpDuotone,
  },
};

export const FileWordIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
