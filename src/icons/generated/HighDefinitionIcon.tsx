import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HighDefinitionIconLight as HighDefinitionIconLightClassic, HighDefinitionIconRegular as HighDefinitionIconRegularClassic, HighDefinitionIconSolid as HighDefinitionIconSolidClassic, HighDefinitionIconThin as HighDefinitionIconThinClassic } from "../static/classic/h.js";
import { HighDefinitionIconDefault as HighDefinitionIconDefaultDuotone, HighDefinitionIconLight as HighDefinitionIconLightDuotone, HighDefinitionIconRegular as HighDefinitionIconRegularDuotone, HighDefinitionIconThin as HighDefinitionIconThinDuotone } from "../static/duotone/h.js";
import { HighDefinitionIconLight as HighDefinitionIconLightSharp, HighDefinitionIconRegular as HighDefinitionIconRegularSharp, HighDefinitionIconSolid as HighDefinitionIconSolidSharp, HighDefinitionIconThin as HighDefinitionIconThinSharp } from "../static/sharp/h.js";
import { HighDefinitionIconLight as HighDefinitionIconLightSharpDuotone, HighDefinitionIconRegular as HighDefinitionIconRegularSharpDuotone, HighDefinitionIconSolid as HighDefinitionIconSolidSharpDuotone, HighDefinitionIconThin as HighDefinitionIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HighDefinitionIconLightClassic,
    "regular": HighDefinitionIconRegularClassic,
    "solid": HighDefinitionIconSolidClassic,
    "thin": HighDefinitionIconThinClassic,
  },
  "duotone": {
    "default": HighDefinitionIconDefaultDuotone,
    "light": HighDefinitionIconLightDuotone,
    "regular": HighDefinitionIconRegularDuotone,
    "thin": HighDefinitionIconThinDuotone,
  },
  "sharp": {
    "light": HighDefinitionIconLightSharp,
    "regular": HighDefinitionIconRegularSharp,
    "solid": HighDefinitionIconSolidSharp,
    "thin": HighDefinitionIconThinSharp,
  },
  "sharp-duotone": {
    "light": HighDefinitionIconLightSharpDuotone,
    "regular": HighDefinitionIconRegularSharpDuotone,
    "solid": HighDefinitionIconSolidSharpDuotone,
    "thin": HighDefinitionIconThinSharpDuotone,
  },
};

export const HighDefinitionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
