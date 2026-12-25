import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EngineExclamationIconLight as EngineExclamationIconLightClassic, EngineExclamationIconRegular as EngineExclamationIconRegularClassic, EngineExclamationIconSolid as EngineExclamationIconSolidClassic, EngineExclamationIconThin as EngineExclamationIconThinClassic } from "../static/classic/e.js";
import { EngineExclamationIconDefault as EngineExclamationIconDefaultDuotone, EngineExclamationIconLight as EngineExclamationIconLightDuotone, EngineExclamationIconRegular as EngineExclamationIconRegularDuotone, EngineExclamationIconThin as EngineExclamationIconThinDuotone } from "../static/duotone/e.js";
import { EngineExclamationIconLight as EngineExclamationIconLightSharp, EngineExclamationIconRegular as EngineExclamationIconRegularSharp, EngineExclamationIconSolid as EngineExclamationIconSolidSharp, EngineExclamationIconThin as EngineExclamationIconThinSharp } from "../static/sharp/e.js";
import { EngineExclamationIconLight as EngineExclamationIconLightSharpDuotone, EngineExclamationIconRegular as EngineExclamationIconRegularSharpDuotone, EngineExclamationIconSolid as EngineExclamationIconSolidSharpDuotone, EngineExclamationIconThin as EngineExclamationIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EngineExclamationIconLightClassic,
    "regular": EngineExclamationIconRegularClassic,
    "solid": EngineExclamationIconSolidClassic,
    "thin": EngineExclamationIconThinClassic,
  },
  "duotone": {
    "default": EngineExclamationIconDefaultDuotone,
    "light": EngineExclamationIconLightDuotone,
    "regular": EngineExclamationIconRegularDuotone,
    "thin": EngineExclamationIconThinDuotone,
  },
  "sharp": {
    "light": EngineExclamationIconLightSharp,
    "regular": EngineExclamationIconRegularSharp,
    "solid": EngineExclamationIconSolidSharp,
    "thin": EngineExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": EngineExclamationIconLightSharpDuotone,
    "regular": EngineExclamationIconRegularSharpDuotone,
    "solid": EngineExclamationIconSolidSharpDuotone,
    "thin": EngineExclamationIconThinSharpDuotone,
  },
};

export const EngineExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
