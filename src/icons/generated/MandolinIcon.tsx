import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MandolinIconLight as MandolinIconLightClassic, MandolinIconRegular as MandolinIconRegularClassic, MandolinIconSolid as MandolinIconSolidClassic, MandolinIconThin as MandolinIconThinClassic } from "../static/classic/m.js";
import { MandolinIconDefault as MandolinIconDefaultDuotone, MandolinIconLight as MandolinIconLightDuotone, MandolinIconRegular as MandolinIconRegularDuotone, MandolinIconThin as MandolinIconThinDuotone } from "../static/duotone/m.js";
import { MandolinIconLight as MandolinIconLightSharp, MandolinIconRegular as MandolinIconRegularSharp, MandolinIconSolid as MandolinIconSolidSharp, MandolinIconThin as MandolinIconThinSharp } from "../static/sharp/m.js";
import { MandolinIconLight as MandolinIconLightSharpDuotone, MandolinIconRegular as MandolinIconRegularSharpDuotone, MandolinIconSolid as MandolinIconSolidSharpDuotone, MandolinIconThin as MandolinIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MandolinIconLightClassic,
    "regular": MandolinIconRegularClassic,
    "solid": MandolinIconSolidClassic,
    "thin": MandolinIconThinClassic,
  },
  "duotone": {
    "default": MandolinIconDefaultDuotone,
    "light": MandolinIconLightDuotone,
    "regular": MandolinIconRegularDuotone,
    "thin": MandolinIconThinDuotone,
  },
  "sharp": {
    "light": MandolinIconLightSharp,
    "regular": MandolinIconRegularSharp,
    "solid": MandolinIconSolidSharp,
    "thin": MandolinIconThinSharp,
  },
  "sharp-duotone": {
    "light": MandolinIconLightSharpDuotone,
    "regular": MandolinIconRegularSharpDuotone,
    "solid": MandolinIconSolidSharpDuotone,
    "thin": MandolinIconThinSharpDuotone,
  },
};

export const MandolinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
