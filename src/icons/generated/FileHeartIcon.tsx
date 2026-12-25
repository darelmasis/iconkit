import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileHeartIconLight as FileHeartIconLightClassic, FileHeartIconRegular as FileHeartIconRegularClassic, FileHeartIconSolid as FileHeartIconSolidClassic, FileHeartIconThin as FileHeartIconThinClassic } from "../static/classic/f.js";
import { FileHeartIconDefault as FileHeartIconDefaultDuotone, FileHeartIconLight as FileHeartIconLightDuotone, FileHeartIconRegular as FileHeartIconRegularDuotone, FileHeartIconThin as FileHeartIconThinDuotone } from "../static/duotone/f.js";
import { FileHeartIconLight as FileHeartIconLightSharp, FileHeartIconRegular as FileHeartIconRegularSharp, FileHeartIconSolid as FileHeartIconSolidSharp, FileHeartIconThin as FileHeartIconThinSharp } from "../static/sharp/f.js";
import { FileHeartIconLight as FileHeartIconLightSharpDuotone, FileHeartIconRegular as FileHeartIconRegularSharpDuotone, FileHeartIconSolid as FileHeartIconSolidSharpDuotone, FileHeartIconThin as FileHeartIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileHeartIconLightClassic,
    "regular": FileHeartIconRegularClassic,
    "solid": FileHeartIconSolidClassic,
    "thin": FileHeartIconThinClassic,
  },
  "duotone": {
    "default": FileHeartIconDefaultDuotone,
    "light": FileHeartIconLightDuotone,
    "regular": FileHeartIconRegularDuotone,
    "thin": FileHeartIconThinDuotone,
  },
  "sharp": {
    "light": FileHeartIconLightSharp,
    "regular": FileHeartIconRegularSharp,
    "solid": FileHeartIconSolidSharp,
    "thin": FileHeartIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileHeartIconLightSharpDuotone,
    "regular": FileHeartIconRegularSharpDuotone,
    "solid": FileHeartIconSolidSharpDuotone,
    "thin": FileHeartIconThinSharpDuotone,
  },
};

export const FileHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
