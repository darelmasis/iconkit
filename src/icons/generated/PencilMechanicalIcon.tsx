import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PencilMechanicalIconLight as PencilMechanicalIconLightClassic, PencilMechanicalIconRegular as PencilMechanicalIconRegularClassic, PencilMechanicalIconSolid as PencilMechanicalIconSolidClassic, PencilMechanicalIconThin as PencilMechanicalIconThinClassic } from "../static/classic/p.js";
import { PencilMechanicalIconDefault as PencilMechanicalIconDefaultDuotone, PencilMechanicalIconLight as PencilMechanicalIconLightDuotone, PencilMechanicalIconRegular as PencilMechanicalIconRegularDuotone, PencilMechanicalIconThin as PencilMechanicalIconThinDuotone } from "../static/duotone/p.js";
import { PencilMechanicalIconLight as PencilMechanicalIconLightSharp, PencilMechanicalIconRegular as PencilMechanicalIconRegularSharp, PencilMechanicalIconSolid as PencilMechanicalIconSolidSharp, PencilMechanicalIconThin as PencilMechanicalIconThinSharp } from "../static/sharp/p.js";
import { PencilMechanicalIconLight as PencilMechanicalIconLightSharpDuotone, PencilMechanicalIconRegular as PencilMechanicalIconRegularSharpDuotone, PencilMechanicalIconSolid as PencilMechanicalIconSolidSharpDuotone, PencilMechanicalIconThin as PencilMechanicalIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PencilMechanicalIconLightClassic,
    "regular": PencilMechanicalIconRegularClassic,
    "solid": PencilMechanicalIconSolidClassic,
    "thin": PencilMechanicalIconThinClassic,
  },
  "duotone": {
    "default": PencilMechanicalIconDefaultDuotone,
    "light": PencilMechanicalIconLightDuotone,
    "regular": PencilMechanicalIconRegularDuotone,
    "thin": PencilMechanicalIconThinDuotone,
  },
  "sharp": {
    "light": PencilMechanicalIconLightSharp,
    "regular": PencilMechanicalIconRegularSharp,
    "solid": PencilMechanicalIconSolidSharp,
    "thin": PencilMechanicalIconThinSharp,
  },
  "sharp-duotone": {
    "light": PencilMechanicalIconLightSharpDuotone,
    "regular": PencilMechanicalIconRegularSharpDuotone,
    "solid": PencilMechanicalIconSolidSharpDuotone,
    "thin": PencilMechanicalIconThinSharpDuotone,
  },
};

export const PencilMechanicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
