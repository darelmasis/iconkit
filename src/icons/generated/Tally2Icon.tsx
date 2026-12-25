import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Tally2IconLight as Tally2IconLightClassic, Tally2IconRegular as Tally2IconRegularClassic, Tally2IconSolid as Tally2IconSolidClassic, Tally2IconThin as Tally2IconThinClassic } from "../static/classic/t.js";
import { Tally2IconDefault as Tally2IconDefaultDuotone, Tally2IconLight as Tally2IconLightDuotone, Tally2IconRegular as Tally2IconRegularDuotone, Tally2IconThin as Tally2IconThinDuotone } from "../static/duotone/t.js";
import { Tally2IconLight as Tally2IconLightSharp, Tally2IconRegular as Tally2IconRegularSharp, Tally2IconSolid as Tally2IconSolidSharp, Tally2IconThin as Tally2IconThinSharp } from "../static/sharp/t.js";
import { Tally2IconLight as Tally2IconLightSharpDuotone, Tally2IconRegular as Tally2IconRegularSharpDuotone, Tally2IconSolid as Tally2IconSolidSharpDuotone, Tally2IconThin as Tally2IconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Tally2IconLightClassic,
    "regular": Tally2IconRegularClassic,
    "solid": Tally2IconSolidClassic,
    "thin": Tally2IconThinClassic,
  },
  "duotone": {
    "default": Tally2IconDefaultDuotone,
    "light": Tally2IconLightDuotone,
    "regular": Tally2IconRegularDuotone,
    "thin": Tally2IconThinDuotone,
  },
  "sharp": {
    "light": Tally2IconLightSharp,
    "regular": Tally2IconRegularSharp,
    "solid": Tally2IconSolidSharp,
    "thin": Tally2IconThinSharp,
  },
  "sharp-duotone": {
    "light": Tally2IconLightSharpDuotone,
    "regular": Tally2IconRegularSharpDuotone,
    "solid": Tally2IconSolidSharpDuotone,
    "thin": Tally2IconThinSharpDuotone,
  },
};

export const Tally2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
