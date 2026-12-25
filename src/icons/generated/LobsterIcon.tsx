import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LobsterIconLight as LobsterIconLightClassic, LobsterIconRegular as LobsterIconRegularClassic, LobsterIconSolid as LobsterIconSolidClassic, LobsterIconThin as LobsterIconThinClassic } from "../static/classic/l.js";
import { LobsterIconDefault as LobsterIconDefaultDuotone, LobsterIconLight as LobsterIconLightDuotone, LobsterIconRegular as LobsterIconRegularDuotone, LobsterIconThin as LobsterIconThinDuotone } from "../static/duotone/l.js";
import { LobsterIconLight as LobsterIconLightSharp, LobsterIconRegular as LobsterIconRegularSharp, LobsterIconSolid as LobsterIconSolidSharp, LobsterIconThin as LobsterIconThinSharp } from "../static/sharp/l.js";
import { LobsterIconLight as LobsterIconLightSharpDuotone, LobsterIconRegular as LobsterIconRegularSharpDuotone, LobsterIconSolid as LobsterIconSolidSharpDuotone, LobsterIconThin as LobsterIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LobsterIconLightClassic,
    "regular": LobsterIconRegularClassic,
    "solid": LobsterIconSolidClassic,
    "thin": LobsterIconThinClassic,
  },
  "duotone": {
    "default": LobsterIconDefaultDuotone,
    "light": LobsterIconLightDuotone,
    "regular": LobsterIconRegularDuotone,
    "thin": LobsterIconThinDuotone,
  },
  "sharp": {
    "light": LobsterIconLightSharp,
    "regular": LobsterIconRegularSharp,
    "solid": LobsterIconSolidSharp,
    "thin": LobsterIconThinSharp,
  },
  "sharp-duotone": {
    "light": LobsterIconLightSharpDuotone,
    "regular": LobsterIconRegularSharpDuotone,
    "solid": LobsterIconSolidSharpDuotone,
    "thin": LobsterIconThinSharpDuotone,
  },
};

export const LobsterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
