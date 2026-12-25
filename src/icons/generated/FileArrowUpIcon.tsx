import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileArrowUpIconLight as FileArrowUpIconLightClassic, FileArrowUpIconRegular as FileArrowUpIconRegularClassic, FileArrowUpIconSolid as FileArrowUpIconSolidClassic, FileArrowUpIconThin as FileArrowUpIconThinClassic } from "../static/classic/f.js";
import { FileArrowUpIconDefault as FileArrowUpIconDefaultDuotone, FileArrowUpIconLight as FileArrowUpIconLightDuotone, FileArrowUpIconRegular as FileArrowUpIconRegularDuotone, FileArrowUpIconThin as FileArrowUpIconThinDuotone } from "../static/duotone/f.js";
import { FileArrowUpIconLight as FileArrowUpIconLightSharp, FileArrowUpIconRegular as FileArrowUpIconRegularSharp, FileArrowUpIconSolid as FileArrowUpIconSolidSharp, FileArrowUpIconThin as FileArrowUpIconThinSharp } from "../static/sharp/f.js";
import { FileArrowUpIconLight as FileArrowUpIconLightSharpDuotone, FileArrowUpIconRegular as FileArrowUpIconRegularSharpDuotone, FileArrowUpIconSolid as FileArrowUpIconSolidSharpDuotone, FileArrowUpIconThin as FileArrowUpIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileArrowUpIconLightClassic,
    "regular": FileArrowUpIconRegularClassic,
    "solid": FileArrowUpIconSolidClassic,
    "thin": FileArrowUpIconThinClassic,
  },
  "duotone": {
    "default": FileArrowUpIconDefaultDuotone,
    "light": FileArrowUpIconLightDuotone,
    "regular": FileArrowUpIconRegularDuotone,
    "thin": FileArrowUpIconThinDuotone,
  },
  "sharp": {
    "light": FileArrowUpIconLightSharp,
    "regular": FileArrowUpIconRegularSharp,
    "solid": FileArrowUpIconSolidSharp,
    "thin": FileArrowUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileArrowUpIconLightSharpDuotone,
    "regular": FileArrowUpIconRegularSharpDuotone,
    "solid": FileArrowUpIconSolidSharpDuotone,
    "thin": FileArrowUpIconThinSharpDuotone,
  },
};

export const FileArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
