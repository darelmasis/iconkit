import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NairaSignIconLight as NairaSignIconLightClassic, NairaSignIconRegular as NairaSignIconRegularClassic, NairaSignIconSolid as NairaSignIconSolidClassic, NairaSignIconThin as NairaSignIconThinClassic } from "../static/classic/n.js";
import { NairaSignIconDefault as NairaSignIconDefaultDuotone, NairaSignIconLight as NairaSignIconLightDuotone, NairaSignIconRegular as NairaSignIconRegularDuotone, NairaSignIconThin as NairaSignIconThinDuotone } from "../static/duotone/n.js";
import { NairaSignIconLight as NairaSignIconLightSharp, NairaSignIconRegular as NairaSignIconRegularSharp, NairaSignIconSolid as NairaSignIconSolidSharp, NairaSignIconThin as NairaSignIconThinSharp } from "../static/sharp/n.js";
import { NairaSignIconLight as NairaSignIconLightSharpDuotone, NairaSignIconRegular as NairaSignIconRegularSharpDuotone, NairaSignIconSolid as NairaSignIconSolidSharpDuotone, NairaSignIconThin as NairaSignIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NairaSignIconLightClassic,
    "regular": NairaSignIconRegularClassic,
    "solid": NairaSignIconSolidClassic,
    "thin": NairaSignIconThinClassic,
  },
  "duotone": {
    "default": NairaSignIconDefaultDuotone,
    "light": NairaSignIconLightDuotone,
    "regular": NairaSignIconRegularDuotone,
    "thin": NairaSignIconThinDuotone,
  },
  "sharp": {
    "light": NairaSignIconLightSharp,
    "regular": NairaSignIconRegularSharp,
    "solid": NairaSignIconSolidSharp,
    "thin": NairaSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": NairaSignIconLightSharpDuotone,
    "regular": NairaSignIconRegularSharpDuotone,
    "solid": NairaSignIconSolidSharpDuotone,
    "thin": NairaSignIconThinSharpDuotone,
  },
};

export const NairaSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
