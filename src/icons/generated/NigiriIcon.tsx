import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NigiriIconLight as NigiriIconLightClassic, NigiriIconRegular as NigiriIconRegularClassic, NigiriIconSolid as NigiriIconSolidClassic, NigiriIconThin as NigiriIconThinClassic } from "../static/classic/n.js";
import { NigiriIconDefault as NigiriIconDefaultDuotone, NigiriIconLight as NigiriIconLightDuotone, NigiriIconRegular as NigiriIconRegularDuotone, NigiriIconThin as NigiriIconThinDuotone } from "../static/duotone/n.js";
import { NigiriIconLight as NigiriIconLightSharp, NigiriIconRegular as NigiriIconRegularSharp, NigiriIconSolid as NigiriIconSolidSharp, NigiriIconThin as NigiriIconThinSharp } from "../static/sharp/n.js";
import { NigiriIconLight as NigiriIconLightSharpDuotone, NigiriIconRegular as NigiriIconRegularSharpDuotone, NigiriIconSolid as NigiriIconSolidSharpDuotone, NigiriIconThin as NigiriIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NigiriIconLightClassic,
    "regular": NigiriIconRegularClassic,
    "solid": NigiriIconSolidClassic,
    "thin": NigiriIconThinClassic,
  },
  "duotone": {
    "default": NigiriIconDefaultDuotone,
    "light": NigiriIconLightDuotone,
    "regular": NigiriIconRegularDuotone,
    "thin": NigiriIconThinDuotone,
  },
  "sharp": {
    "light": NigiriIconLightSharp,
    "regular": NigiriIconRegularSharp,
    "solid": NigiriIconSolidSharp,
    "thin": NigiriIconThinSharp,
  },
  "sharp-duotone": {
    "light": NigiriIconLightSharpDuotone,
    "regular": NigiriIconRegularSharpDuotone,
    "solid": NigiriIconSolidSharpDuotone,
    "thin": NigiriIconThinSharpDuotone,
  },
};

export const NigiriIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
