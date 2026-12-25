import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MaceIconLight as MaceIconLightClassic, MaceIconRegular as MaceIconRegularClassic, MaceIconSolid as MaceIconSolidClassic, MaceIconThin as MaceIconThinClassic } from "../static/classic/m.js";
import { MaceIconDefault as MaceIconDefaultDuotone, MaceIconLight as MaceIconLightDuotone, MaceIconRegular as MaceIconRegularDuotone, MaceIconThin as MaceIconThinDuotone } from "../static/duotone/m.js";
import { MaceIconLight as MaceIconLightSharp, MaceIconRegular as MaceIconRegularSharp, MaceIconSolid as MaceIconSolidSharp, MaceIconThin as MaceIconThinSharp } from "../static/sharp/m.js";
import { MaceIconLight as MaceIconLightSharpDuotone, MaceIconRegular as MaceIconRegularSharpDuotone, MaceIconSolid as MaceIconSolidSharpDuotone, MaceIconThin as MaceIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MaceIconLightClassic,
    "regular": MaceIconRegularClassic,
    "solid": MaceIconSolidClassic,
    "thin": MaceIconThinClassic,
  },
  "duotone": {
    "default": MaceIconDefaultDuotone,
    "light": MaceIconLightDuotone,
    "regular": MaceIconRegularDuotone,
    "thin": MaceIconThinDuotone,
  },
  "sharp": {
    "light": MaceIconLightSharp,
    "regular": MaceIconRegularSharp,
    "solid": MaceIconSolidSharp,
    "thin": MaceIconThinSharp,
  },
  "sharp-duotone": {
    "light": MaceIconLightSharpDuotone,
    "regular": MaceIconRegularSharpDuotone,
    "solid": MaceIconSolidSharpDuotone,
    "thin": MaceIconThinSharpDuotone,
  },
};

export const MaceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
