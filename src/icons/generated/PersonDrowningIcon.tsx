import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonDrowningIconLight as PersonDrowningIconLightClassic, PersonDrowningIconRegular as PersonDrowningIconRegularClassic, PersonDrowningIconSolid as PersonDrowningIconSolidClassic, PersonDrowningIconThin as PersonDrowningIconThinClassic } from "../static/classic/p.js";
import { PersonDrowningIconDefault as PersonDrowningIconDefaultDuotone, PersonDrowningIconLight as PersonDrowningIconLightDuotone, PersonDrowningIconRegular as PersonDrowningIconRegularDuotone, PersonDrowningIconThin as PersonDrowningIconThinDuotone } from "../static/duotone/p.js";
import { PersonDrowningIconLight as PersonDrowningIconLightSharp, PersonDrowningIconRegular as PersonDrowningIconRegularSharp, PersonDrowningIconSolid as PersonDrowningIconSolidSharp, PersonDrowningIconThin as PersonDrowningIconThinSharp } from "../static/sharp/p.js";
import { PersonDrowningIconLight as PersonDrowningIconLightSharpDuotone, PersonDrowningIconRegular as PersonDrowningIconRegularSharpDuotone, PersonDrowningIconSolid as PersonDrowningIconSolidSharpDuotone, PersonDrowningIconThin as PersonDrowningIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonDrowningIconLightClassic,
    "regular": PersonDrowningIconRegularClassic,
    "solid": PersonDrowningIconSolidClassic,
    "thin": PersonDrowningIconThinClassic,
  },
  "duotone": {
    "default": PersonDrowningIconDefaultDuotone,
    "light": PersonDrowningIconLightDuotone,
    "regular": PersonDrowningIconRegularDuotone,
    "thin": PersonDrowningIconThinDuotone,
  },
  "sharp": {
    "light": PersonDrowningIconLightSharp,
    "regular": PersonDrowningIconRegularSharp,
    "solid": PersonDrowningIconSolidSharp,
    "thin": PersonDrowningIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonDrowningIconLightSharpDuotone,
    "regular": PersonDrowningIconRegularSharpDuotone,
    "solid": PersonDrowningIconSolidSharpDuotone,
    "thin": PersonDrowningIconThinSharpDuotone,
  },
};

export const PersonDrowningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
