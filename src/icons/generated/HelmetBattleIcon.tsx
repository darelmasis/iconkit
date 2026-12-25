import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HelmetBattleIconLight as HelmetBattleIconLightClassic, HelmetBattleIconRegular as HelmetBattleIconRegularClassic, HelmetBattleIconSolid as HelmetBattleIconSolidClassic, HelmetBattleIconThin as HelmetBattleIconThinClassic } from "../static/classic/h.js";
import { HelmetBattleIconDefault as HelmetBattleIconDefaultDuotone, HelmetBattleIconLight as HelmetBattleIconLightDuotone, HelmetBattleIconRegular as HelmetBattleIconRegularDuotone, HelmetBattleIconThin as HelmetBattleIconThinDuotone } from "../static/duotone/h.js";
import { HelmetBattleIconLight as HelmetBattleIconLightSharp, HelmetBattleIconRegular as HelmetBattleIconRegularSharp, HelmetBattleIconSolid as HelmetBattleIconSolidSharp, HelmetBattleIconThin as HelmetBattleIconThinSharp } from "../static/sharp/h.js";
import { HelmetBattleIconLight as HelmetBattleIconLightSharpDuotone, HelmetBattleIconRegular as HelmetBattleIconRegularSharpDuotone, HelmetBattleIconSolid as HelmetBattleIconSolidSharpDuotone, HelmetBattleIconThin as HelmetBattleIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HelmetBattleIconLightClassic,
    "regular": HelmetBattleIconRegularClassic,
    "solid": HelmetBattleIconSolidClassic,
    "thin": HelmetBattleIconThinClassic,
  },
  "duotone": {
    "default": HelmetBattleIconDefaultDuotone,
    "light": HelmetBattleIconLightDuotone,
    "regular": HelmetBattleIconRegularDuotone,
    "thin": HelmetBattleIconThinDuotone,
  },
  "sharp": {
    "light": HelmetBattleIconLightSharp,
    "regular": HelmetBattleIconRegularSharp,
    "solid": HelmetBattleIconSolidSharp,
    "thin": HelmetBattleIconThinSharp,
  },
  "sharp-duotone": {
    "light": HelmetBattleIconLightSharpDuotone,
    "regular": HelmetBattleIconRegularSharpDuotone,
    "solid": HelmetBattleIconSolidSharpDuotone,
    "thin": HelmetBattleIconThinSharpDuotone,
  },
};

export const HelmetBattleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
