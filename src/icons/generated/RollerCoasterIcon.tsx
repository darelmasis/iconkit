import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RollerCoasterIconLight as RollerCoasterIconLightClassic, RollerCoasterIconRegular as RollerCoasterIconRegularClassic, RollerCoasterIconSolid as RollerCoasterIconSolidClassic, RollerCoasterIconThin as RollerCoasterIconThinClassic } from "../static/classic/r.js";
import { RollerCoasterIconDefault as RollerCoasterIconDefaultDuotone, RollerCoasterIconLight as RollerCoasterIconLightDuotone, RollerCoasterIconRegular as RollerCoasterIconRegularDuotone, RollerCoasterIconThin as RollerCoasterIconThinDuotone } from "../static/duotone/r.js";
import { RollerCoasterIconLight as RollerCoasterIconLightSharp, RollerCoasterIconRegular as RollerCoasterIconRegularSharp, RollerCoasterIconSolid as RollerCoasterIconSolidSharp, RollerCoasterIconThin as RollerCoasterIconThinSharp } from "../static/sharp/r.js";
import { RollerCoasterIconLight as RollerCoasterIconLightSharpDuotone, RollerCoasterIconRegular as RollerCoasterIconRegularSharpDuotone, RollerCoasterIconSolid as RollerCoasterIconSolidSharpDuotone, RollerCoasterIconThin as RollerCoasterIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RollerCoasterIconLightClassic,
    "regular": RollerCoasterIconRegularClassic,
    "solid": RollerCoasterIconSolidClassic,
    "thin": RollerCoasterIconThinClassic,
  },
  "duotone": {
    "default": RollerCoasterIconDefaultDuotone,
    "light": RollerCoasterIconLightDuotone,
    "regular": RollerCoasterIconRegularDuotone,
    "thin": RollerCoasterIconThinDuotone,
  },
  "sharp": {
    "light": RollerCoasterIconLightSharp,
    "regular": RollerCoasterIconRegularSharp,
    "solid": RollerCoasterIconSolidSharp,
    "thin": RollerCoasterIconThinSharp,
  },
  "sharp-duotone": {
    "light": RollerCoasterIconLightSharpDuotone,
    "regular": RollerCoasterIconRegularSharpDuotone,
    "solid": RollerCoasterIconSolidSharpDuotone,
    "thin": RollerCoasterIconThinSharpDuotone,
  },
};

export const RollerCoasterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
