import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AxeBattleIconLight as AxeBattleIconLightClassic, AxeBattleIconRegular as AxeBattleIconRegularClassic, AxeBattleIconSolid as AxeBattleIconSolidClassic, AxeBattleIconThin as AxeBattleIconThinClassic } from "../static/classic/a.js";
import { AxeBattleIconDefault as AxeBattleIconDefaultDuotone, AxeBattleIconLight as AxeBattleIconLightDuotone, AxeBattleIconRegular as AxeBattleIconRegularDuotone, AxeBattleIconThin as AxeBattleIconThinDuotone } from "../static/duotone/a.js";
import { AxeBattleIconLight as AxeBattleIconLightSharp, AxeBattleIconRegular as AxeBattleIconRegularSharp, AxeBattleIconSolid as AxeBattleIconSolidSharp, AxeBattleIconThin as AxeBattleIconThinSharp } from "../static/sharp/a.js";
import { AxeBattleIconLight as AxeBattleIconLightSharpDuotone, AxeBattleIconRegular as AxeBattleIconRegularSharpDuotone, AxeBattleIconSolid as AxeBattleIconSolidSharpDuotone, AxeBattleIconThin as AxeBattleIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AxeBattleIconLightClassic,
    "regular": AxeBattleIconRegularClassic,
    "solid": AxeBattleIconSolidClassic,
    "thin": AxeBattleIconThinClassic,
  },
  "duotone": {
    "default": AxeBattleIconDefaultDuotone,
    "light": AxeBattleIconLightDuotone,
    "regular": AxeBattleIconRegularDuotone,
    "thin": AxeBattleIconThinDuotone,
  },
  "sharp": {
    "light": AxeBattleIconLightSharp,
    "regular": AxeBattleIconRegularSharp,
    "solid": AxeBattleIconSolidSharp,
    "thin": AxeBattleIconThinSharp,
  },
  "sharp-duotone": {
    "light": AxeBattleIconLightSharpDuotone,
    "regular": AxeBattleIconRegularSharpDuotone,
    "solid": AxeBattleIconSolidSharpDuotone,
    "thin": AxeBattleIconThinSharpDuotone,
  },
};

export const AxeBattleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
