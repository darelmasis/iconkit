import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LeafyGreenIconLight as LeafyGreenIconLightClassic, LeafyGreenIconRegular as LeafyGreenIconRegularClassic, LeafyGreenIconSolid as LeafyGreenIconSolidClassic, LeafyGreenIconThin as LeafyGreenIconThinClassic } from "../static/classic/l.js";
import { LeafyGreenIconDefault as LeafyGreenIconDefaultDuotone, LeafyGreenIconLight as LeafyGreenIconLightDuotone, LeafyGreenIconRegular as LeafyGreenIconRegularDuotone, LeafyGreenIconThin as LeafyGreenIconThinDuotone } from "../static/duotone/l.js";
import { LeafyGreenIconLight as LeafyGreenIconLightSharp, LeafyGreenIconRegular as LeafyGreenIconRegularSharp, LeafyGreenIconSolid as LeafyGreenIconSolidSharp, LeafyGreenIconThin as LeafyGreenIconThinSharp } from "../static/sharp/l.js";
import { LeafyGreenIconLight as LeafyGreenIconLightSharpDuotone, LeafyGreenIconRegular as LeafyGreenIconRegularSharpDuotone, LeafyGreenIconSolid as LeafyGreenIconSolidSharpDuotone, LeafyGreenIconThin as LeafyGreenIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LeafyGreenIconLightClassic,
    "regular": LeafyGreenIconRegularClassic,
    "solid": LeafyGreenIconSolidClassic,
    "thin": LeafyGreenIconThinClassic,
  },
  "duotone": {
    "default": LeafyGreenIconDefaultDuotone,
    "light": LeafyGreenIconLightDuotone,
    "regular": LeafyGreenIconRegularDuotone,
    "thin": LeafyGreenIconThinDuotone,
  },
  "sharp": {
    "light": LeafyGreenIconLightSharp,
    "regular": LeafyGreenIconRegularSharp,
    "solid": LeafyGreenIconSolidSharp,
    "thin": LeafyGreenIconThinSharp,
  },
  "sharp-duotone": {
    "light": LeafyGreenIconLightSharpDuotone,
    "regular": LeafyGreenIconRegularSharpDuotone,
    "solid": LeafyGreenIconSolidSharpDuotone,
    "thin": LeafyGreenIconThinSharpDuotone,
  },
};

export const LeafyGreenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
