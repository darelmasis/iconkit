import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MelonIconLight as MelonIconLightClassic, MelonIconRegular as MelonIconRegularClassic, MelonIconSolid as MelonIconSolidClassic, MelonIconThin as MelonIconThinClassic } from "../static/classic/m.js";
import { MelonIconDefault as MelonIconDefaultDuotone, MelonIconLight as MelonIconLightDuotone, MelonIconRegular as MelonIconRegularDuotone, MelonIconThin as MelonIconThinDuotone } from "../static/duotone/m.js";
import { MelonIconLight as MelonIconLightSharp, MelonIconRegular as MelonIconRegularSharp, MelonIconSolid as MelonIconSolidSharp, MelonIconThin as MelonIconThinSharp } from "../static/sharp/m.js";
import { MelonIconLight as MelonIconLightSharpDuotone, MelonIconRegular as MelonIconRegularSharpDuotone, MelonIconSolid as MelonIconSolidSharpDuotone, MelonIconThin as MelonIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MelonIconLightClassic,
    "regular": MelonIconRegularClassic,
    "solid": MelonIconSolidClassic,
    "thin": MelonIconThinClassic,
  },
  "duotone": {
    "default": MelonIconDefaultDuotone,
    "light": MelonIconLightDuotone,
    "regular": MelonIconRegularDuotone,
    "thin": MelonIconThinDuotone,
  },
  "sharp": {
    "light": MelonIconLightSharp,
    "regular": MelonIconRegularSharp,
    "solid": MelonIconSolidSharp,
    "thin": MelonIconThinSharp,
  },
  "sharp-duotone": {
    "light": MelonIconLightSharpDuotone,
    "regular": MelonIconRegularSharpDuotone,
    "solid": MelonIconSolidSharpDuotone,
    "thin": MelonIconThinSharpDuotone,
  },
};

export const MelonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
