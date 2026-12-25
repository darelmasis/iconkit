import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileSvgIconLight as FileSvgIconLightClassic, FileSvgIconRegular as FileSvgIconRegularClassic, FileSvgIconSolid as FileSvgIconSolidClassic, FileSvgIconThin as FileSvgIconThinClassic } from "../static/classic/f.js";
import { FileSvgIconDefault as FileSvgIconDefaultDuotone, FileSvgIconLight as FileSvgIconLightDuotone, FileSvgIconRegular as FileSvgIconRegularDuotone, FileSvgIconThin as FileSvgIconThinDuotone } from "../static/duotone/f.js";
import { FileSvgIconLight as FileSvgIconLightSharp, FileSvgIconRegular as FileSvgIconRegularSharp, FileSvgIconSolid as FileSvgIconSolidSharp, FileSvgIconThin as FileSvgIconThinSharp } from "../static/sharp/f.js";
import { FileSvgIconLight as FileSvgIconLightSharpDuotone, FileSvgIconRegular as FileSvgIconRegularSharpDuotone, FileSvgIconSolid as FileSvgIconSolidSharpDuotone, FileSvgIconThin as FileSvgIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileSvgIconLightClassic,
    "regular": FileSvgIconRegularClassic,
    "solid": FileSvgIconSolidClassic,
    "thin": FileSvgIconThinClassic,
  },
  "duotone": {
    "default": FileSvgIconDefaultDuotone,
    "light": FileSvgIconLightDuotone,
    "regular": FileSvgIconRegularDuotone,
    "thin": FileSvgIconThinDuotone,
  },
  "sharp": {
    "light": FileSvgIconLightSharp,
    "regular": FileSvgIconRegularSharp,
    "solid": FileSvgIconSolidSharp,
    "thin": FileSvgIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileSvgIconLightSharpDuotone,
    "regular": FileSvgIconRegularSharpDuotone,
    "solid": FileSvgIconSolidSharpDuotone,
    "thin": FileSvgIconThinSharpDuotone,
  },
};

export const FileSvgIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
