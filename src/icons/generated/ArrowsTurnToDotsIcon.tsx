import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsTurnToDotsIconLight as ArrowsTurnToDotsIconLightClassic, ArrowsTurnToDotsIconRegular as ArrowsTurnToDotsIconRegularClassic, ArrowsTurnToDotsIconSolid as ArrowsTurnToDotsIconSolidClassic, ArrowsTurnToDotsIconThin as ArrowsTurnToDotsIconThinClassic } from "../static/classic/a.js";
import { ArrowsTurnToDotsIconDefault as ArrowsTurnToDotsIconDefaultDuotone, ArrowsTurnToDotsIconLight as ArrowsTurnToDotsIconLightDuotone, ArrowsTurnToDotsIconRegular as ArrowsTurnToDotsIconRegularDuotone, ArrowsTurnToDotsIconThin as ArrowsTurnToDotsIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsTurnToDotsIconLight as ArrowsTurnToDotsIconLightSharp, ArrowsTurnToDotsIconRegular as ArrowsTurnToDotsIconRegularSharp, ArrowsTurnToDotsIconSolid as ArrowsTurnToDotsIconSolidSharp, ArrowsTurnToDotsIconThin as ArrowsTurnToDotsIconThinSharp } from "../static/sharp/a.js";
import { ArrowsTurnToDotsIconLight as ArrowsTurnToDotsIconLightSharpDuotone, ArrowsTurnToDotsIconRegular as ArrowsTurnToDotsIconRegularSharpDuotone, ArrowsTurnToDotsIconSolid as ArrowsTurnToDotsIconSolidSharpDuotone, ArrowsTurnToDotsIconThin as ArrowsTurnToDotsIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsTurnToDotsIconLightClassic,
    "regular": ArrowsTurnToDotsIconRegularClassic,
    "solid": ArrowsTurnToDotsIconSolidClassic,
    "thin": ArrowsTurnToDotsIconThinClassic,
  },
  "duotone": {
    "default": ArrowsTurnToDotsIconDefaultDuotone,
    "light": ArrowsTurnToDotsIconLightDuotone,
    "regular": ArrowsTurnToDotsIconRegularDuotone,
    "thin": ArrowsTurnToDotsIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsTurnToDotsIconLightSharp,
    "regular": ArrowsTurnToDotsIconRegularSharp,
    "solid": ArrowsTurnToDotsIconSolidSharp,
    "thin": ArrowsTurnToDotsIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsTurnToDotsIconLightSharpDuotone,
    "regular": ArrowsTurnToDotsIconRegularSharpDuotone,
    "solid": ArrowsTurnToDotsIconSolidSharpDuotone,
    "thin": ArrowsTurnToDotsIconThinSharpDuotone,
  },
};

export const ArrowsTurnToDotsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
