import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RingsWeddingIconLight as RingsWeddingIconLightClassic, RingsWeddingIconRegular as RingsWeddingIconRegularClassic, RingsWeddingIconSolid as RingsWeddingIconSolidClassic, RingsWeddingIconThin as RingsWeddingIconThinClassic } from "../static/classic/r.js";
import { RingsWeddingIconDefault as RingsWeddingIconDefaultDuotone, RingsWeddingIconLight as RingsWeddingIconLightDuotone, RingsWeddingIconRegular as RingsWeddingIconRegularDuotone, RingsWeddingIconThin as RingsWeddingIconThinDuotone } from "../static/duotone/r.js";
import { RingsWeddingIconLight as RingsWeddingIconLightSharp, RingsWeddingIconRegular as RingsWeddingIconRegularSharp, RingsWeddingIconSolid as RingsWeddingIconSolidSharp, RingsWeddingIconThin as RingsWeddingIconThinSharp } from "../static/sharp/r.js";
import { RingsWeddingIconLight as RingsWeddingIconLightSharpDuotone, RingsWeddingIconRegular as RingsWeddingIconRegularSharpDuotone, RingsWeddingIconSolid as RingsWeddingIconSolidSharpDuotone, RingsWeddingIconThin as RingsWeddingIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RingsWeddingIconLightClassic,
    "regular": RingsWeddingIconRegularClassic,
    "solid": RingsWeddingIconSolidClassic,
    "thin": RingsWeddingIconThinClassic,
  },
  "duotone": {
    "default": RingsWeddingIconDefaultDuotone,
    "light": RingsWeddingIconLightDuotone,
    "regular": RingsWeddingIconRegularDuotone,
    "thin": RingsWeddingIconThinDuotone,
  },
  "sharp": {
    "light": RingsWeddingIconLightSharp,
    "regular": RingsWeddingIconRegularSharp,
    "solid": RingsWeddingIconSolidSharp,
    "thin": RingsWeddingIconThinSharp,
  },
  "sharp-duotone": {
    "light": RingsWeddingIconLightSharpDuotone,
    "regular": RingsWeddingIconRegularSharpDuotone,
    "solid": RingsWeddingIconSolidSharpDuotone,
    "thin": RingsWeddingIconThinSharpDuotone,
  },
};

export const RingsWeddingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
