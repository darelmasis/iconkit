import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TornadoIconLight as TornadoIconLightClassic, TornadoIconRegular as TornadoIconRegularClassic, TornadoIconSolid as TornadoIconSolidClassic, TornadoIconThin as TornadoIconThinClassic } from "../static/classic/t.js";
import { TornadoIconDefault as TornadoIconDefaultDuotone, TornadoIconLight as TornadoIconLightDuotone, TornadoIconRegular as TornadoIconRegularDuotone, TornadoIconThin as TornadoIconThinDuotone } from "../static/duotone/t.js";
import { TornadoIconLight as TornadoIconLightSharp, TornadoIconRegular as TornadoIconRegularSharp, TornadoIconSolid as TornadoIconSolidSharp, TornadoIconThin as TornadoIconThinSharp } from "../static/sharp/t.js";
import { TornadoIconLight as TornadoIconLightSharpDuotone, TornadoIconRegular as TornadoIconRegularSharpDuotone, TornadoIconSolid as TornadoIconSolidSharpDuotone, TornadoIconThin as TornadoIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TornadoIconLightClassic,
    "regular": TornadoIconRegularClassic,
    "solid": TornadoIconSolidClassic,
    "thin": TornadoIconThinClassic,
  },
  "duotone": {
    "default": TornadoIconDefaultDuotone,
    "light": TornadoIconLightDuotone,
    "regular": TornadoIconRegularDuotone,
    "thin": TornadoIconThinDuotone,
  },
  "sharp": {
    "light": TornadoIconLightSharp,
    "regular": TornadoIconRegularSharp,
    "solid": TornadoIconSolidSharp,
    "thin": TornadoIconThinSharp,
  },
  "sharp-duotone": {
    "light": TornadoIconLightSharpDuotone,
    "regular": TornadoIconRegularSharpDuotone,
    "solid": TornadoIconSolidSharpDuotone,
    "thin": TornadoIconThinSharpDuotone,
  },
};

export const TornadoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
