import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EngineIconLight as EngineIconLightClassic, EngineIconRegular as EngineIconRegularClassic, EngineIconSolid as EngineIconSolidClassic, EngineIconThin as EngineIconThinClassic } from "../static/classic/e.js";
import { EngineIconDefault as EngineIconDefaultDuotone, EngineIconLight as EngineIconLightDuotone, EngineIconRegular as EngineIconRegularDuotone, EngineIconThin as EngineIconThinDuotone } from "../static/duotone/e.js";
import { EngineIconLight as EngineIconLightSharp, EngineIconRegular as EngineIconRegularSharp, EngineIconSolid as EngineIconSolidSharp, EngineIconThin as EngineIconThinSharp } from "../static/sharp/e.js";
import { EngineIconLight as EngineIconLightSharpDuotone, EngineIconRegular as EngineIconRegularSharpDuotone, EngineIconSolid as EngineIconSolidSharpDuotone, EngineIconThin as EngineIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EngineIconLightClassic,
    "regular": EngineIconRegularClassic,
    "solid": EngineIconSolidClassic,
    "thin": EngineIconThinClassic,
  },
  "duotone": {
    "default": EngineIconDefaultDuotone,
    "light": EngineIconLightDuotone,
    "regular": EngineIconRegularDuotone,
    "thin": EngineIconThinDuotone,
  },
  "sharp": {
    "light": EngineIconLightSharp,
    "regular": EngineIconRegularSharp,
    "solid": EngineIconSolidSharp,
    "thin": EngineIconThinSharp,
  },
  "sharp-duotone": {
    "light": EngineIconLightSharpDuotone,
    "regular": EngineIconRegularSharpDuotone,
    "solid": EngineIconSolidSharpDuotone,
    "thin": EngineIconThinSharpDuotone,
  },
};

export const EngineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
