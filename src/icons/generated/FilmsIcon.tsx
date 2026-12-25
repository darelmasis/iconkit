import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FilmsIconLight as FilmsIconLightClassic, FilmsIconRegular as FilmsIconRegularClassic, FilmsIconSolid as FilmsIconSolidClassic, FilmsIconThin as FilmsIconThinClassic } from "../static/classic/f.js";
import { FilmsIconDefault as FilmsIconDefaultDuotone, FilmsIconLight as FilmsIconLightDuotone, FilmsIconRegular as FilmsIconRegularDuotone, FilmsIconThin as FilmsIconThinDuotone } from "../static/duotone/f.js";
import { FilmsIconLight as FilmsIconLightSharp, FilmsIconRegular as FilmsIconRegularSharp, FilmsIconSolid as FilmsIconSolidSharp, FilmsIconThin as FilmsIconThinSharp } from "../static/sharp/f.js";
import { FilmsIconLight as FilmsIconLightSharpDuotone, FilmsIconRegular as FilmsIconRegularSharpDuotone, FilmsIconSolid as FilmsIconSolidSharpDuotone, FilmsIconThin as FilmsIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FilmsIconLightClassic,
    "regular": FilmsIconRegularClassic,
    "solid": FilmsIconSolidClassic,
    "thin": FilmsIconThinClassic,
  },
  "duotone": {
    "default": FilmsIconDefaultDuotone,
    "light": FilmsIconLightDuotone,
    "regular": FilmsIconRegularDuotone,
    "thin": FilmsIconThinDuotone,
  },
  "sharp": {
    "light": FilmsIconLightSharp,
    "regular": FilmsIconRegularSharp,
    "solid": FilmsIconSolidSharp,
    "thin": FilmsIconThinSharp,
  },
  "sharp-duotone": {
    "light": FilmsIconLightSharpDuotone,
    "regular": FilmsIconRegularSharpDuotone,
    "solid": FilmsIconSolidSharpDuotone,
    "thin": FilmsIconThinSharpDuotone,
  },
};

export const FilmsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
