import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileVectorIconLight as FileVectorIconLightClassic, FileVectorIconRegular as FileVectorIconRegularClassic, FileVectorIconSolid as FileVectorIconSolidClassic, FileVectorIconThin as FileVectorIconThinClassic } from "../static/classic/f.js";
import { FileVectorIconDefault as FileVectorIconDefaultDuotone, FileVectorIconLight as FileVectorIconLightDuotone, FileVectorIconRegular as FileVectorIconRegularDuotone, FileVectorIconThin as FileVectorIconThinDuotone } from "../static/duotone/f.js";
import { FileVectorIconLight as FileVectorIconLightSharp, FileVectorIconRegular as FileVectorIconRegularSharp, FileVectorIconSolid as FileVectorIconSolidSharp, FileVectorIconThin as FileVectorIconThinSharp } from "../static/sharp/f.js";
import { FileVectorIconLight as FileVectorIconLightSharpDuotone, FileVectorIconRegular as FileVectorIconRegularSharpDuotone, FileVectorIconSolid as FileVectorIconSolidSharpDuotone, FileVectorIconThin as FileVectorIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileVectorIconLightClassic,
    "regular": FileVectorIconRegularClassic,
    "solid": FileVectorIconSolidClassic,
    "thin": FileVectorIconThinClassic,
  },
  "duotone": {
    "default": FileVectorIconDefaultDuotone,
    "light": FileVectorIconLightDuotone,
    "regular": FileVectorIconRegularDuotone,
    "thin": FileVectorIconThinDuotone,
  },
  "sharp": {
    "light": FileVectorIconLightSharp,
    "regular": FileVectorIconRegularSharp,
    "solid": FileVectorIconSolidSharp,
    "thin": FileVectorIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileVectorIconLightSharpDuotone,
    "regular": FileVectorIconRegularSharpDuotone,
    "solid": FileVectorIconSolidSharpDuotone,
    "thin": FileVectorIconThinSharpDuotone,
  },
};

export const FileVectorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
