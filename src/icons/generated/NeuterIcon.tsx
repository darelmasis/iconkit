import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NeuterIconLight as NeuterIconLightClassic, NeuterIconRegular as NeuterIconRegularClassic, NeuterIconSolid as NeuterIconSolidClassic, NeuterIconThin as NeuterIconThinClassic } from "../static/classic/n.js";
import { NeuterIconDefault as NeuterIconDefaultDuotone, NeuterIconLight as NeuterIconLightDuotone, NeuterIconRegular as NeuterIconRegularDuotone, NeuterIconThin as NeuterIconThinDuotone } from "../static/duotone/n.js";
import { NeuterIconLight as NeuterIconLightSharp, NeuterIconRegular as NeuterIconRegularSharp, NeuterIconSolid as NeuterIconSolidSharp, NeuterIconThin as NeuterIconThinSharp } from "../static/sharp/n.js";
import { NeuterIconLight as NeuterIconLightSharpDuotone, NeuterIconRegular as NeuterIconRegularSharpDuotone, NeuterIconSolid as NeuterIconSolidSharpDuotone, NeuterIconThin as NeuterIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NeuterIconLightClassic,
    "regular": NeuterIconRegularClassic,
    "solid": NeuterIconSolidClassic,
    "thin": NeuterIconThinClassic,
  },
  "duotone": {
    "default": NeuterIconDefaultDuotone,
    "light": NeuterIconLightDuotone,
    "regular": NeuterIconRegularDuotone,
    "thin": NeuterIconThinDuotone,
  },
  "sharp": {
    "light": NeuterIconLightSharp,
    "regular": NeuterIconRegularSharp,
    "solid": NeuterIconSolidSharp,
    "thin": NeuterIconThinSharp,
  },
  "sharp-duotone": {
    "light": NeuterIconLightSharpDuotone,
    "regular": NeuterIconRegularSharpDuotone,
    "solid": NeuterIconSolidSharpDuotone,
    "thin": NeuterIconThinSharpDuotone,
  },
};

export const NeuterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
