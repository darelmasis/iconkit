import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MegaphoneIconLight as MegaphoneIconLightClassic, MegaphoneIconRegular as MegaphoneIconRegularClassic, MegaphoneIconSolid as MegaphoneIconSolidClassic, MegaphoneIconThin as MegaphoneIconThinClassic } from "../static/classic/m.js";
import { MegaphoneIconDefault as MegaphoneIconDefaultDuotone, MegaphoneIconLight as MegaphoneIconLightDuotone, MegaphoneIconRegular as MegaphoneIconRegularDuotone, MegaphoneIconThin as MegaphoneIconThinDuotone } from "../static/duotone/m.js";
import { MegaphoneIconLight as MegaphoneIconLightSharp, MegaphoneIconRegular as MegaphoneIconRegularSharp, MegaphoneIconSolid as MegaphoneIconSolidSharp, MegaphoneIconThin as MegaphoneIconThinSharp } from "../static/sharp/m.js";
import { MegaphoneIconLight as MegaphoneIconLightSharpDuotone, MegaphoneIconRegular as MegaphoneIconRegularSharpDuotone, MegaphoneIconSolid as MegaphoneIconSolidSharpDuotone, MegaphoneIconThin as MegaphoneIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MegaphoneIconLightClassic,
    "regular": MegaphoneIconRegularClassic,
    "solid": MegaphoneIconSolidClassic,
    "thin": MegaphoneIconThinClassic,
  },
  "duotone": {
    "default": MegaphoneIconDefaultDuotone,
    "light": MegaphoneIconLightDuotone,
    "regular": MegaphoneIconRegularDuotone,
    "thin": MegaphoneIconThinDuotone,
  },
  "sharp": {
    "light": MegaphoneIconLightSharp,
    "regular": MegaphoneIconRegularSharp,
    "solid": MegaphoneIconSolidSharp,
    "thin": MegaphoneIconThinSharp,
  },
  "sharp-duotone": {
    "light": MegaphoneIconLightSharpDuotone,
    "regular": MegaphoneIconRegularSharpDuotone,
    "solid": MegaphoneIconSolidSharpDuotone,
    "thin": MegaphoneIconThinSharpDuotone,
  },
};

export const MegaphoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
