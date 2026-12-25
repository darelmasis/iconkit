import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileArrowDownIconLight as FileArrowDownIconLightClassic, FileArrowDownIconRegular as FileArrowDownIconRegularClassic, FileArrowDownIconSolid as FileArrowDownIconSolidClassic, FileArrowDownIconThin as FileArrowDownIconThinClassic } from "../static/classic/f.js";
import { FileArrowDownIconDefault as FileArrowDownIconDefaultDuotone, FileArrowDownIconLight as FileArrowDownIconLightDuotone, FileArrowDownIconRegular as FileArrowDownIconRegularDuotone, FileArrowDownIconThin as FileArrowDownIconThinDuotone } from "../static/duotone/f.js";
import { FileArrowDownIconLight as FileArrowDownIconLightSharp, FileArrowDownIconRegular as FileArrowDownIconRegularSharp, FileArrowDownIconSolid as FileArrowDownIconSolidSharp, FileArrowDownIconThin as FileArrowDownIconThinSharp } from "../static/sharp/f.js";
import { FileArrowDownIconLight as FileArrowDownIconLightSharpDuotone, FileArrowDownIconRegular as FileArrowDownIconRegularSharpDuotone, FileArrowDownIconSolid as FileArrowDownIconSolidSharpDuotone, FileArrowDownIconThin as FileArrowDownIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileArrowDownIconLightClassic,
    "regular": FileArrowDownIconRegularClassic,
    "solid": FileArrowDownIconSolidClassic,
    "thin": FileArrowDownIconThinClassic,
  },
  "duotone": {
    "default": FileArrowDownIconDefaultDuotone,
    "light": FileArrowDownIconLightDuotone,
    "regular": FileArrowDownIconRegularDuotone,
    "thin": FileArrowDownIconThinDuotone,
  },
  "sharp": {
    "light": FileArrowDownIconLightSharp,
    "regular": FileArrowDownIconRegularSharp,
    "solid": FileArrowDownIconSolidSharp,
    "thin": FileArrowDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileArrowDownIconLightSharpDuotone,
    "regular": FileArrowDownIconRegularSharpDuotone,
    "solid": FileArrowDownIconSolidSharpDuotone,
    "thin": FileArrowDownIconThinSharpDuotone,
  },
};

export const FileArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
